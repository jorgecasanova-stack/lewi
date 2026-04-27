export type NoteType = 'voice_note' | 'interview' | 'press_conference' | 'test_drive' | 'article_idea';

export type GeneratedOutputType = 'bullets' | 'summary' | 'article' | 'qa' | 'video_script' | 'custom';

export interface EditorialNote {
  id: string;
  title: string;
  folderId?: string;
  noteType: NoteType;
  audioUrl?: string;
  rawTranscript?: string;
  createdAt: string;
}
