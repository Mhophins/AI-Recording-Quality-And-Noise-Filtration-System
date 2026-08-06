import type {
  AudioUploadResponse,
  EnhanceResponse,
  EngineInfo,
  MetricsResponse,
} from "@/types/api";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API error ${res.status}: ${body}`);
  }
  return res.json() as Promise<T>;
}

export async function listEngines(): Promise<EngineInfo[]> {
  const res = await fetch(`${API_BASE_URL}/api/v1/engines`);
  return handleResponse(res);
}

export async function uploadAudio(file: File): Promise<AudioUploadResponse> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${API_BASE_URL}/api/v1/audio/upload`, {
    method: "POST",
    body: formData,
  });
  return handleResponse(res);
}

export async function recordAudio(blob: Blob): Promise<AudioUploadResponse> {
  const formData = new FormData();
  formData.append("file", blob, "recording.webm");
  const res = await fetch(`${API_BASE_URL}/api/v1/audio/record`, {
    method: "POST",
    body: formData,
  });
  return handleResponse(res);
}

export async function runEnhance(
  audioId: string,
  engineId: string
): Promise<EnhanceResponse> {
  const res = await fetch(`${API_BASE_URL}/api/v1/enhance`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ audio_id: audioId, engine_id: engineId }),
  });
  return handleResponse(res);
}

export async function getMetrics(
  originalAudioId: string,
  processedAudioId: string,
  referenceAudioId?: string
): Promise<MetricsResponse> {
  const res = await fetch(`${API_BASE_URL}/api/v1/metrics`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      original_audio_id: originalAudioId,
      processed_audio_id: processedAudioId,
      reference_audio_id: referenceAudioId,
    }),
  });
  return handleResponse(res);
}

export function originalAudioUrl(audioId: string): string {
  return `${API_BASE_URL}/api/v1/audio/${audioId}`;
}

export function processedAudioUrl(processedAudioId: string): string {
  return `${API_BASE_URL}/api/v1/audio/processed/${processedAudioId}`;
}

// Present now, unused until Milestone 2 introduces async job processing --
// keeps the call-site shape stable when polling becomes necessary.
export async function pollJob(jobId: string): Promise<unknown> {
  const res = await fetch(`${API_BASE_URL}/api/v1/jobs/${jobId}`);
  return handleResponse(res);
}
