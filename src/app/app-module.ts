import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { App } from './app';
import { AppRoutingModule } from './app-routing-module';

import { Header } from './components/header/header';

import { MediaList } from './pages/media-list/media-list';
import { MediaForm } from './pages/media-form/media-form';
import { MediaDetails } from './pages/media-details/media-details';

@NgModule({
  declarations: [
    App,
    Header,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,

    MediaList,
    MediaForm,
    MediaDetails,
  ],
  providers: [],
  bootstrap: [App],
})
export class AppModule {}
