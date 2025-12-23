import { Injectable } from '@angular/core';
import { MediaItem } from '../models/media-item.model';

const STORAGE_KEY = 'media_collection';

@Injectable({
  providedIn: 'root',
})
export class MediaService {
  private items: MediaItem[] = [];

  constructor() {
    this.load();

    
    if (this.items.length === 0) {
      this.items = [
        {
          id: '1',
          title: 'Демо зображення',
          type: 'image',
          url: '/assets/images/images1.jpg',
          description: 'Демонстраційне зображення',
          tags: ['demo'],
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Демо відео',
          type: 'video',
          url: '/assets/video/video1.mp4',
          description: 'Демонстраційне відео',
          tags: ['demo'],
          createdAt: new Date().toISOString(),
        },
      ];
      this.save();
    }
  }
  
  getAll(): MediaItem[] {
    return this.items;
  }

  getById(id: string): MediaItem | undefined {
    return this.items.find(i => i.id === id);
  }

  add(item: MediaItem): void {
    this.items.push(item);
    this.save();
  }

  update(updated: MediaItem): void {
    this.items = this.items.map(i =>
      i.id === updated.id ? updated : i
    );
    this.save();
  }

  delete(id: string): void {
    this.items = this.items.filter(i => i.id !== id);
    this.save();
  }

  private load(): void {
    const data = localStorage.getItem(STORAGE_KEY);
    this.items = data ? JSON.parse(data) : [];
  }

  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
  }
}
