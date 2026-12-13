import { getNvidiaClient, NVIDIA_MODEL } from "@/lib/nvidia";
import { acquire, release } from "@/lib/rate-limit";

type Body = {
  prompt?: string;
  imageUrl?: string;
};

function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

function isHttpsUrl(value: string) {
  try {
    return new URL(value).protocol === "https:" && value.length <= 2048;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return Response.json({ error: "Origen no permitido." }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as Body | null;
  const prompt = body?.prompt?.trim();

  if (!prompt || prompt.length > 4000) {
    return Response.json(
      { error: "Envía un 'prompt' de entre 1 y 4000 caracteres." },
      { status: 400 },
    );
  }

  if (body?.imageUrl && !isHttpsUrl(body.imageUrl)) {
    return Response.json(
      { error: "'imageUrl' debe ser una URL https válida." },
      { status: 400 },
    );
  }

  // El último salto lo añade el proxy de confianza; los anteriores los controla el cliente.
  const forwarded = request.headers.get("x-forwarded-for")?.split(",");
  const ip =
    request.headers.get("x-real-ip")?.trim() ||
    forwarded?.[forwarded.length - 1]?.trim() ||
    "unknown";
  if (!acquire(ip)) {
    return Response.json(
      { error: "Demasiadas solicitudes, inténtalo en un minuto." },
      { status: 429 },
    );
  }

  let client;
  try {
    client = getNvidiaClient();
  } catch {
    release();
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

  let completion;
  try {
    completion = await client.chat.completions.create({
      model: NVIDIA_MODEL,
      messages: [{ role: "user", content }],
      temperature: 1,
      top_p: 0.95,
      max_tokens: 2048,
      stream: true,
      // Parámetro propio de NVIDIA, no incluido en los tipos de OpenAI.
      ...({
        chat_template_kwargs: { enable_thinking: false },
      } as object),
    });
  } catch {
    release();
    return Response.json(
      { error: "Error al consultar el proveedor de IA." },
      { status: 502 },
    );
  }

  let released = false;
  const releaseOnce = () => {
    if (!released) {
      released = true;
      release();
    }
  };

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
      } finally {
        releaseOnce();
      }
    },
    cancel() {
      completion.controller.abort();
      releaseOnce();
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
