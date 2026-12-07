import { Component, Input, OnChanges } from '@angular/core';
import { HttpService } from '../../core/services/http.service';
import { RowSection } from '../row-section/row-section';
import { Collection } from '../../core/model/collection.model';

@Component({
  imports: [ RowSection ],
  selector: 'app-more-like-section',
  styleUrl: './more-like-section.scss',
  templateUrl: './more-like-section.html',
})
export class MoreLikeSection implements OnChanges {

  @Input()
  public respectiveContentId: number | null = null;

  protected relatedCollections: string[] = ['European Cinema'];

  constructor(private service: HttpService) { }

  ngOnChanges(): void {

    if (this.respectiveContentId === null) {
      this.relatedCollections = [];
      return;
    }

    this.relatedCollections = this.service
    .getCollectionsByPosterId(this.respectiveContentId)
    .map((collection) => collection.name);

  }

  protected filterRelatedCollections(posterId: number): Collection[] {
    return this.service.getCollectionsByPosterId(posterId);
  }

}
