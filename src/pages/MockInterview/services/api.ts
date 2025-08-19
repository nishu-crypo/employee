import axios from "axios";

const client = axios.create({ baseURL: "/api", timeout: 30000 });

export async function transcribeAudio(formData: FormData) {
  const res = await client.post("/transcribe", formData, { headers: { "Content-Type": "multipart/form-data" } });
  return res.data;
}

export async function askOllama(prompt: { role?: string; course?: string; qcount?: number }) {
  const res = await client.post("/ask-ollama", prompt);
  return res.data;
}

export async function saveInterview(payload: any) {
  const res = await client.post("/save-interview", payload);
  return res.data;
}
