// Supabase Edge Function placeholder.
// Receives raw transcript + desired output type and returns an editorial text.

export type OutputType = 'bullets' | 'summary' | 'article' | 'qa' | 'video_script' | 'custom';

export async function generateEditorialOutput(transcript: string, outputType: OutputType, customPrompt?: string): Promise<string> {
  const instruction = customPrompt || `Convert this transcript into ${outputType}.`;
  // TODO: call an LLM provider here
  return `${instruction}\n\n${transcript}`;
}
