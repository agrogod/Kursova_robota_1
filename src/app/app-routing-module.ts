import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MediaList } from './pages/media-list/media-list';
import { MediaForm } from './pages/media-form/media-form';
import { MediaDetails } from './pages/media-details/media-details';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'media' },
  { path: 'media', component: MediaList },
  { path: 'media/new', component: MediaForm },
  { path: 'media/:id', component: MediaDetails },
  { path: 'media/:id/edit', component: MediaForm },
  { path: '**', redirectTo: 'media' },
  { path: 'media/new', component: MediaForm },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
