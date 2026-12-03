import { Component, Input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { HttpService } from '../../core/services/http.service';

@Component({
  imports: [RouterLink],
  selector: 'app-poster-grid',
  styleUrl: './poster-grid.scss',
  templateUrl: './poster-grid.html',
})
export class PosterGrid {

  protected contents;

  constructor(private http: HttpService) {
    this.contents = signal(this.http.mockData());
  }

  @Input()
  public collectionId: number | null = null;

  @Input()
  public tabSelectedOption: string = '';

  @Input()
  public matchBySearch: string = '';

  @Input()
  public matchByCountry: string = '';

  @Input()
  public matchByGenre: string = '';

  @Input()
  public matchByLanguage: string = '';

  @Input()
  public matchByDecade: string = '';

  @Input()
  public isChoosedByEditor: boolean = false;

  @Input()
  public yearDescendin: string = '';


  protected filterContents() {
    const normalize = (value: string): string =>
    value.trim().toLowerCase();

    const type = normalize(this.tabSelectedOption);
    const search = normalize(this.matchBySearch);
    const country = normalize(this.matchByCountry);
    const genre = normalize(this.matchByGenre);
    const language = normalize(this.matchByLanguage);
    const decade = normalize(this.matchByDecade);

    const hasTypeFilter = type !== '' && type !== 'all';

    const hasCountryFilter =
      country !== '' && country !== 'all countries';

    const hasGenreFilter =
      genre !== '' && genre !== 'all genres';

    const hasLanguageFilter =
      language !== '' && language !== 'all languages';

    const hasDecadeFilter =
      decade !== '' && decade !== 'all decades';

    const hasCollectionFilter = this.collectionId !== null;

    const decadeStart = hasDecadeFilter
      ? Number(decade.replace(/s$/i, ''))
      : null;

      const decadeEnd = decadeStart !== null
        ? decadeStart + 9
        : null;

        return this.contents()
        .filter((content) => {
          const contentYear = content.year;

          const matchesType =
            !hasTypeFilter ||
            normalize(content.type) === type;

          const matchesSearch =
            !search ||
            normalize(content.poster_title).includes(search);

          const matchesCountry =
            !hasCountryFilter ||
            content.countries.some(
              (contentCountry) =>
              normalize(contentCountry).includes(country)
          );

          const matchesGenre =
            !hasGenreFilter ||
            content.genre.some(
              (contentGenre) =>
              normalize(contentGenre).includes(genre)
          );

          const matchesLanguage =
            !hasLanguageFilter ||
            normalize(content.language).includes(language);

          const matchesDecade =
            !hasDecadeFilter ||
            (
              decadeStart !== null &&
                decadeEnd !== null &&
                contentYear >= decadeStart &&
                contentYear <= decadeEnd
          );

          const matchesEditor =
            !this.isChoosedByEditor ||
            content.editor_pick;

          const matchesCollection =
            !hasCollectionFilter ||
            content.collectionIds.includes(this.collectionId!);

          return (
            matchesType &&
              matchesSearch &&
              matchesCountry &&
              matchesGenre &&
              matchesLanguage &&
              matchesDecade &&
              matchesEditor &&
              matchesCollection
          );
        })
        .sort((a, b) => {
          return this.yearDescendin === 'asc'
            ? a.year - b.year
            : b.year - a.year;
        });
  }
}
