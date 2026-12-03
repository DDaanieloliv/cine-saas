import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { HttpService } from '../../core/services/http.service';
import { CollectionCard } from '../../core/model/collectionCard.model';
import { COLLECTION_DEFINITIONS } from '../../core/constants/collection-definition';
import { COLLECTION_PALETTES } from '../../core/constants/collection-palletes';

@Component({
  selector: 'app-collection-grid',
  imports: [RouterLink],
  templateUrl: './collection-grid.html',
  styleUrl: './collection-grid.scss',
})
export class CollectionGrid {

  protected collections: CollectionCard[] = [];

  constructor(private http: HttpService) {
    const posters = this.http.mockData();

    this.collections = COLLECTION_DEFINITIONS.map((collection, index) => {

      const collectionPosters = posters.filter((poster) =>
        poster.collectionIds.includes(collection.id)
      );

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
  }
}
