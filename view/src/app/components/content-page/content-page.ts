import { Component, inject } from '@angular/core';
import { ContentHero } from '../content-hero/content-hero';
import { ContentEditorial } from '../content-editorial/content-editorial';
import { CastSection } from '../cast-section/cast-section';
import { MoreLikeSection } from '../more-like-section/more-like-section';
import { ActivatedRoute } from '@angular/router';
import { CollectionGrid } from '../collection-grid/collection-grid';
import { Poster } from '../../core/model/poster.model';
import { HttpService } from '../../core/services/http.service';

@Component({
  imports: [ ContentHero, ContentEditorial, CastSection, MoreLikeSection, CollectionGrid ],
  selector: 'app-content-page',
  styleUrl: './content-page.scss',
  templateUrl: './content-page.html',
})
export class ContentPage {

  private service: HttpService = inject(HttpService);

  constructor(private r: ActivatedRoute) {}

  protected contentId: number | null = null

  protected contentEntity: Poster | null = null

  ngOnInit() {
    this.r.queryParamMap.subscribe(params => {
      const content = params.get('title');

      this.contentId = content !== null
        ? Number(content)
        : null
    });

    const posterId = this.contentId
    if (posterId !== null) {
      const entity = this.service.getPosterById(posterId);
      if (entity !== undefined) {
        this.contentEntity = entity;
      } else {
        this.contentId = null;
      }
    } else {
      this.contentId = posterId;
    }
  }
}
