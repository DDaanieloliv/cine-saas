import { Component } from '@angular/core';
import { ContentHero } from '../content-hero/content-hero';
import { ContentEditorial } from '../content-editorial/content-editorial';
import { CastSection } from '../cast-section/cast-section';
import { MoreLikeSection } from '../more-like-section/more-like-section';
import { ActivatedRoute } from '@angular/router';
import { CollectionGrid } from '../collection-grid/collection-grid';

@Component({
  imports: [ ContentHero, ContentEditorial, CastSection, MoreLikeSection, CollectionGrid ],
  selector: 'app-content-page',
  styleUrl: './content-page.scss',
  templateUrl: './content-page.html',
})
export class ContentPage {

  constructor(private r: ActivatedRoute) {}

  protected contentId: number | null = null;

  ngOnInit() {
    this.r.queryParamMap.subscribe(params => {
      const content = params.get('title');

      this.contentId = content !== null
        ? Number(content)
        : null
    });
  }
}
