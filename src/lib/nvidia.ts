import OpenAI from "openai";

export const NVIDIA_MODEL = "nvidia/nemotron-3.5-super-vl-120b-a12b";

let client: OpenAI | undefined;

export function getNvidiaClient() {
  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    throw new Error("Falta la variable de entorno NVIDIA_API_KEY");
  }
  client ??= new OpenAI({
    apiKey,
    baseURL: "https://integrate.api.nvidia.com/v1",
  });
  return client;
}
