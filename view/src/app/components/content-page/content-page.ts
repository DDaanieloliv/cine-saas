import { Component } from '@angular/core';
import { ContentHero } from '../content-hero/content-hero';
import { ContentEditorial } from '../content-editorial/content-editorial';

@Component({
  imports: [ ContentHero, ContentEditorial ],
  selector: 'app-content-page',
  styleUrl: './content-page.scss',
  templateUrl: './content-page.html',
})
export class ContentPage {}
