import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MediaService } from '../../services/media';
import { MediaItem } from '../../models/media-item.model';

@Component({
  selector: 'app-media-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './media-details.html',
})
export class MediaDetails implements OnInit {
  item?: MediaItem;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private mediaService: MediaService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/media']);
      return;
    }

    this.item = this.mediaService.getById(id);
    if (!this.item) this.router.navigate(['/media']);
  }

  delete(): void {
    if (!this.item) return;
    this.mediaService.delete(this.item.id);
    this.router.navigate(['/media']);
  }

  edit(): void {
    if (!this.item) return;
    this.router.navigate(['/media', this.item.id, 'edit']);
  }
}
