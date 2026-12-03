import { Component, Input } from '@angular/core';
import { HttpService } from '../../core/services/http.service';
import { Poster } from '../../core/model/poster.model';
import { Collection } from '../../core/model/collection.model';
import { COLLECTION_DEFINITIONS } from '../../core/constants/collection-definition';
import { RowSection } from '../row-section/row-section';

@Component({
  imports: [ RowSection ],
  selector: 'app-more-like-section',
  styleUrl: './more-like-section.scss',
  templateUrl: './more-like-section.html',
})
export class MoreLikeSection {

  constructor(private service: HttpService) { }

  @Input()
  public respectiveContentId: number | null = null;

  protected relatedCollections: string[] = [];
  protected strictRelatedContent: Poster[] = [];

  protected filterStrictSectionContent(
    genres: string[],
    decade: number
  ): Poster[] {
    const contents: Poster[] = this.service.mockData();

    return contents.filter((content) => {
      const matchesGenres = genres.every((genre) =>
        content.genre.some(
          (contentGenre) =>
            contentGenre.trim().toLowerCase() === genre.trim().toLowerCase()
        )
      );

      const decadeStart = decade;
      const decadeEnd = decade + 9;

      const matchesDecade =
        content.year >= decadeStart &&
        content.year <= decadeEnd;

      return matchesGenres && matchesDecade;
    });
  }


  protected filterRelatedCollections(posterId: number): Collection[] {
    const contents: Poster[] = this.service.mockData();

    const poster = contents.find(
      (content) => content.id === posterId
    );

    if (!poster) {
      return [];
    }

    return COLLECTION_DEFINITIONS.filter((collection) =>
      poster.collectionIds.includes(collection.id)
    );
  }
}
