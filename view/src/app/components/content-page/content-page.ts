import { Component } from '@angular/core';
import { ContentHero } from '../content-hero/content-hero';
import { ContentEditorial } from '../content-editorial/content-editorial';
import { CastSection } from '../cast-section/cast-section';
import { MoreLikeSection } from '../more-like-section/more-like-section';

@Component({
  imports: [ ContentHero, ContentEditorial, CastSection, MoreLikeSection ],
  selector: 'app-content-page',
  styleUrl: './content-page.scss',
  templateUrl: './content-page.html',
})
export class ContentPage {}
