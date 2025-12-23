import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MediaService } from '../../services/media';
import { MediaItem, MediaType } from '../../models/media-item.model';

type FilterType = MediaType | 'all';

@Component({
  selector: 'app-media-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './media-list.html',
  styleUrls: ['./media-list.css'],
})
export class MediaList implements OnInit {
  media: MediaItem[] = [];

  search = '';
  typeFilter: FilterType = 'all';

  constructor(private mediaService: MediaService) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.media = this.mediaService.getAll();
  }

  delete(id: string): void {
    this.mediaService.delete(id);
    this.refresh();
  }

  setTypeFilter(v: FilterType): void {
    this.typeFilter = v;
  }

  clearFilters(): void {
    this.search = '';
    this.typeFilter = 'all';
  }

  get filteredMedia(): MediaItem[] {
    const q = this.search.trim().toLowerCase();

    return this.media.filter(item => {
      const matchType = this.typeFilter === 'all' || item.type === this.typeFilter;

      const text = `${item.title} ${(item.description || '')} ${(item.tags || []).join(' ')}`.toLowerCase();
      const matchSearch = !q || text.includes(q);

      return matchType && matchSearch;
    });
  }
}
