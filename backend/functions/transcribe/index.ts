// Supabase Edge Function placeholder.
// Receives an audio file URL, sends it to a transcription provider, and stores raw_transcript in notes.

export async function transcribeAudio(audioUrl: string): Promise<string> {
  // TODO: download audio from Supabase Storage
  // TODO: send audio to transcription API
  // TODO: return transcript text
  return `Transcription placeholder for ${audioUrl}`;
}
