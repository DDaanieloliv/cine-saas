import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { RelatedSection } from '../../core/model/relatedSection.model';
import { Poster } from '../../core/model/poster.model';
import { HttpService } from '../../core/services/http.service';
import { COLLECTION_DEFINITIONS } from '../../core/constants/collection-definition';

@Component({
  imports: [RouterLink],
  selector: 'app-row-section',
  styleUrl: './row-section.scss',
  templateUrl: './row-section.html',
})
export class RowSection implements OnChanges, AfterViewInit, OnDestroy {

  private initialized = false;

  private frameId: number | null = null;

  @Input()
  public collectionNames: string[] | null = null;

  @Input()
  public collectionLimit: number = -1;

  @Input()
  public posterLimit: number = 10;

  @Input()
  public singleRow: boolean = false;

  @Input()
  public poster_title: string | null = null;

  @Input()
  public type: Poster['type'] | null = null;

  @Input()
  public year: number | null = null;

  @Input()
  public countries: string[] | null = null;

  @Input()
  public genre: string[] | null = null;

  @Input()
  public language: string | null = null;

  @Input()
  public editor_pick: boolean | null = null;

  @Input()
  public collectionIds: number[] | null = null;

  protected blocks: RelatedSection[] = [];

  private readonly defaultCollectionNames: string[] = [
    'High-Tension Thrillers',
    'Films That Touch Your Heart',
    'Nordic Series',
    'Organised Crime',
    'Summer Times',
    'Noir Classics',
    'European Cinema',
  ];

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private service: HttpService
  ) {}

  ngOnChanges(): void {
    if (this.initialized) {
      this.buildBlocks();
    }
  }

  ngOnInit(): void {
    this.initialized = true;
    this.buildBlocks();
  }

  private buildBlocks(): void {
    const filteredPosters = this.service
      .mockData()
      .filter((poster) => this.matchesPosterFilters(poster));

    if (this.singleRow) {
      this.blocks = [
        {
          id: 0,
          related_head: '',
          related_titles:
            this.posterLimit >= 0
              ? filteredPosters.slice(0, this.posterLimit)
              : filteredPosters,
        },
      ];
    } else {
      const names = this.collectionNames ?? this.defaultCollectionNames;

      const collections = COLLECTION_DEFINITIONS.filter((collection) =>
        names.some(
          (name) =>
            name.trim().toLowerCase() === collection.name.trim().toLowerCase()
        )
      );

      const limitedCollections =
        this.collectionLimit >= 0
          ? collections.slice(0, this.collectionLimit)
          : collections;

      this.blocks = limitedCollections.map((collection) => {
        const collectionPosters = filteredPosters.filter((poster) =>
          poster.collectionIds.includes(collection.id)
        );

        return {
          id: collection.id,
          related_head: collection.name,
          related_titles:
            this.posterLimit >= 0
              ? collectionPosters.slice(0, this.posterLimit)
              : collectionPosters,
        };
      });
    }

    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
    }

    this.frameId = requestAnimationFrame(() => {
      this.frameId = null;
      this.updateAllRowControls();
      this.updateRowOpacities();
    });
  }

  private matchesPosterFilters(poster: Poster): boolean {
    const titleFilter = this.poster_title?.trim().toLowerCase();

    const matchesTitle =
      !titleFilter ||
      poster.poster_title.toLowerCase().includes(titleFilter);

    const matchesType =
      this.type === null || this.type === undefined || poster.type === this.type;

    const matchesYear =
      this.year === null || this.year === undefined || poster.year === this.year;

    const matchesCountries =
      !this.countries?.length ||
      this.countries.some((country) =>
        poster.countries.some(
          (posterCountry) =>
            posterCountry.trim().toLowerCase() === country.trim().toLowerCase()
        )
      );

    const matchesGenre =
      !this.genre?.length ||
      this.genre.some((genre) =>
        poster.genre.some(
          (posterGenre) =>
            posterGenre.trim().toLowerCase() === genre.trim().toLowerCase()
        )
      );

    const matchesLanguage =
      this.language === null ||
      this.language === undefined ||
      poster.language.trim().toLowerCase() === this.language.trim().toLowerCase();

    const matchesEditorPick =
      this.editor_pick === null ||
      this.editor_pick === undefined ||
      poster.editor_pick === this.editor_pick;

    const matchesCollectionIds =
      !this.collectionIds?.length ||
      this.collectionIds.some((id) => poster.collectionIds.includes(id));

    return (
      matchesTitle &&
      matchesType &&
      matchesYear &&
      matchesCountries &&
      matchesGenre &&
      matchesLanguage &&
      matchesEditorPick &&
      matchesCollectionIds
    );
  }

  ngAfterViewInit(): void {
    this.updateRowOpacities();
    this.updateAllRowControls();
  }

  ngOnDestroy(): void {
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
    }
  }

  protected rowControls: Record<
    number,
    {
      canScrollLeft: boolean;
      canScrollRight: boolean;
    }
  > = {};

  protected updateRowControls(viewport: HTMLElement, rowId: number): void {
    const maxScrollLeft = viewport.scrollWidth - viewport.clientWidth;

    this.rowControls = {
      ...this.rowControls,
      [rowId]: {
        canScrollLeft: viewport.scrollLeft > 0,
        canScrollRight: viewport.scrollLeft < maxScrollLeft - 1,
      },
    };
  }

  private updateAllRowControls(): void {
    const viewports =
      this.elementRef.nativeElement.querySelectorAll<HTMLElement>(
        '.row_viewport'
      );

    viewports.forEach((viewport) => {
      const rowId = Number(viewport.dataset['rowId']);

      if (Number.isFinite(rowId)) {
        this.updateRowControls(viewport, rowId);
      }
    });
  }

  @HostListener('window:resize')
  protected onWindowResize(): void {
    this.updateAllRowControls();
    this.updateRowOpacities();
  }

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    this.updateRowOpacities();
  }

  protected updateRowOpacities(): void {
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
    }

    this.frameId = requestAnimationFrame(() => {
      const rows = Array.from(
        this.elementRef.nativeElement.querySelectorAll<HTMLElement>(
          '.row_block'
        )
      );

      const viewportCenter = window.innerHeight / 2;

      let focusedRow: HTMLElement | null = null;
      let minDistance = Infinity;

      for (const row of rows) {
        const rect = row.getBoundingClientRect();
        const center = (rect.top + rect.bottom) / 2;
        const distance = Math.abs(center - viewportCenter);

        if (distance < minDistance) {
          minDistance = distance;
          focusedRow = row;
        }
      }

      for (const row of rows) {
        row.style.opacity = row === focusedRow ? '1' : '0.40';
      }

      this.frameId = null;
    });
  }

  protected scrollRow(viewport: HTMLElement, direction: number): void {
    viewport.scrollBy({
      left: direction * viewport.clientWidth * 0.85,
      behavior: 'smooth',
    });
  }
}
