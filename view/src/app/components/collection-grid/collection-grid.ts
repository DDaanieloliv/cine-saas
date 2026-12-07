import { Component, Input, OnChanges } from '@angular/core';
import { RouterLink } from '@angular/router';

import { HttpService } from '../../core/services/http.service';
import { CollectionCard } from '../../core/model/collectionCard.model';
import { COLLECTION_PALETTES } from '../../core/constants/collection-palletes';
import { Collection } from '../../core/model/collection.model';

@Component({
  selector: 'app-collection-grid',
  imports: [RouterLink],
  templateUrl: './collection-grid.html',
  styleUrl: './collection-grid.scss',
})
export class CollectionGrid implements OnChanges {

  @Input()
  public respectiveContentId: number | null = null;

  protected relatedCollectionsToContent: Collection[] = [];

  protected collections: CollectionCard[] = [];

  protected allCollections: CollectionCard[] = [];


  constructor(
    private http: HttpService,
  ) {

    this.allCollections = this.http.getAllCollections().map((collection, index) => {

      const collectionPosters = this.http.getPostersByCollectionId(collection.id);

      return {
        ...collection,
        count: collectionPosters.length,
        filmCount: collectionPosters.filter(
          (poster) => poster.type === 'Film'
        ).length,
        seriesCount: collectionPosters.filter(
          (poster) => poster.type === 'Series'
        ).length,
        palette: COLLECTION_PALETTES[index % COLLECTION_PALETTES.length],
      };
    });

    this.collections = this.allCollections;
  }

  ngOnChanges(): void {

    if (this.respectiveContentId === null) {
      this.relatedCollectionsToContent = [];
      this.collections = this.allCollections;
      return;
    }

    this.relatedCollectionsToContent = this.http
      .getCollectionsByPosterId(this.respectiveContentId);

    const relatedCollectionIds = new Set(
      this.relatedCollectionsToContent.map(
        (collection) => collection.id
      )
    );

    this.collections = this.allCollections.filter(
      (collection) => relatedCollectionIds.has(collection.id)
    );
  }
}
