import { getNvidiaClient, NVIDIA_MODEL } from "@/lib/nvidia";

type Body = {
  prompt?: string;
  imageUrl?: string;
  thinking?: boolean;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Body | null;
  const prompt = body?.prompt?.trim();

  if (!prompt || prompt.length > 4000) {
    return Response.json(
      { error: "Envía un 'prompt' de entre 1 y 4000 caracteres." },
      { status: 400 },
    );
  }

  let client;
  try {
    client = getNvidiaClient();
  } catch {
    return Response.json(
      { error: "La IA no está configurada en el servidor." },
      { status: 503 },
    );
  }

  const content: Array<
    | { type: "text"; text: string }
    | { type: "image_url"; image_url: { url: string } }
  > = [{ type: "text", text: prompt }];
  if (body?.imageUrl) {
    content.push({ type: "image_url", image_url: { url: body.imageUrl } });
  }

  const completion = await client.chat.completions.create({
    model: NVIDIA_MODEL,
    messages: [{ role: "user", content }],
    temperature: 1,
    top_p: 0.95,
    max_tokens: 16384,
    stream: true,
    // Parámetro propio de NVIDIA, no incluido en los tipos de OpenAI.
    ...({
      chat_template_kwargs: { enable_thinking: body?.thinking ?? false },
    } as object),
  });

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of completion) {
          const text = chunk.choices[0]?.delta?.content;
          if (text) controller.enqueue(encoder.encode(text));
        }
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
    cancel() {
      completion.controller.abort();
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
