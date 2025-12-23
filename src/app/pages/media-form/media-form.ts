import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { MediaService } from '../../services/media';
import { MediaItem, MediaType } from '../../models/media-item.model';

@Component({
  selector: 'app-media-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './media-form.html',
})
export class MediaForm implements OnInit {
  isEdit = false;
  editId: string | null = null;

  title = '';
  type: MediaType = 'image';
  url = '';
  tagsText = '';
  description = '';

  constructor(
    private mediaService: MediaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    const item = this.mediaService.getById(id);
    if (!item) {
      this.router.navigate(['/media']);
      return;
    }

    // edit mode
    this.isEdit = true;
    this.editId = id;

    this.title = item.title;
    this.type = item.type;
    this.url = item.url;
    this.tagsText = (item.tags || []).join(', ');
    this.description = item.description || '';
  }

  save(): void {
    if (!this.title.trim() || !this.url.trim()) return;

    const tags = this.tagsText
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    if (this.isEdit && this.editId) {
      const updated: MediaItem = {
        id: this.editId,
        title: this.title.trim(),
        type: this.type,
        url: this.url.trim(),
        tags,
        description: this.description.trim() || undefined,
        createdAt: new Date().toISOString(), // если у тебя есть createdAt и хочешь сохранить старое — скажи, поправим
      };

      this.mediaService.update(updated);
      this.router.navigate(['/media', this.editId]);
      return;
    }

    const item: MediaItem = {
      id: crypto.randomUUID(),
      title: this.title.trim(),
      type: this.type,
      url: this.url.trim(),
      tags,
      description: this.description.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    this.mediaService.add(item);
    this.router.navigate(['/media']);
  }
}
