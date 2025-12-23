export type MediaType = 'image' | 'audio' | 'video' | 'document';

export interface MediaItem {
  id: string;
  title: string;
  type: MediaType;
  url: string;
  tags: string[];
  description?: string;
  createdAt: string;
}
