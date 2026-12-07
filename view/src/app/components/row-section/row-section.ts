import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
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

  private frameId: number | null = null;

  @Input()
  public collectionId: number | null = null;

  @Input()
  public posterLimit: number = 10;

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

  private selectedRandomCollectionId: number | null = null;

  protected posters: RelatedSection[] = [];

  protected isContentPage = false;

  @Input()
  public defaultCollectionNames: string[] | null = [
    'High-Tension Thrillers',
    'Films That Touch Your Heart',
    'Nordic Series',
    'Organised Crime',
    'Summer Times',
    'Noir Classics',
    'European Cinema',
  ];

  protected rowControls: Record<number, {
      canScrollLeft: boolean;
      canScrollRight: boolean;
    }> = {};

  @HostListener('window:resize')
  protected onWindowResize(): void {
    this.updateAllRowControls();
    this.updateRowOpacities();
  }

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    this.updateRowOpacities();
  }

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

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private service: HttpService,
    private r: Router,
  ) {
    this.isContentPage = this.r.url === '/content';
  }

  ngOnChanges(): void {
      this.buildPosters();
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


  private buildPosters(): void {
    const filteredPosters = this.service
      .mockData()
      .filter((poster) => this.matchesPosterFilters(poster));

    const availableCollections = COLLECTION_DEFINITIONS.filter((collection) =>
      filteredPosters.some((poster) =>
        poster.collectionIds.includes(collection.id)
      )
    );

    let collectionsToDisplay: typeof COLLECTION_DEFINITIONS[number][] = [];

    // 1. Quando collectionId é informado, exibe somente essa coleção.
    if (this.collectionId !== null) {
      const selectedCollection = availableCollections.find(
        (collection) => collection.id === this.collectionId
      );

      if (selectedCollection) {
        collectionsToDisplay = [selectedCollection];
      }

    // 2. Quando defaultCollectionNames possui nomes,
    // exibe uma row para cada coleção informada.
    } else if (this.defaultCollectionNames?.length) {
      const selectedCollections = this.defaultCollectionNames
        .map((name) =>
          COLLECTION_DEFINITIONS.find(
            (collection) => collection.name === name
          )
        )
        .filter(
          (collection): collection is typeof COLLECTION_DEFINITIONS[number] =>
            collection !== undefined
        );

      // Evita exibir a mesma coleção mais de uma vez.
      const uniqueCollections = [
        ...new Map(
          selectedCollections.map((collection) => [
            collection.id,
            collection,
          ])
        ).values(),
      ];

      // Mantém somente coleções que possuem posters compatíveis com os filtros.
      collectionsToDisplay = uniqueCollections.filter((collection) =>
        availableCollections.some(
          (available) => available.id === collection.id
        )
      );

    // 3. Quando defaultCollectionNames é null ou vazio,
    // seleciona uma única coleção aleatória.
    } else {
      let selectedCollection = availableCollections.find(
        (collection) =>
          collection.id === this.selectedRandomCollectionId
      );

      if (!selectedCollection && availableCollections.length > 0) {
        const randomIndex = Math.floor(
          Math.random() * availableCollections.length
        );

        selectedCollection = availableCollections[randomIndex];
      }

      this.selectedRandomCollectionId = selectedCollection?.id ?? null;

      if (selectedCollection) {
        collectionsToDisplay = [selectedCollection];
      }
    }

    // Monta as rows aplicando os filtros e o limite individualmente.
    this.posters = collectionsToDisplay.map((collection) => {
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

    // Atualiza os controles após a reconstrução das rows.
    this.rowControls = {};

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
      this.type === null ||
      this.type === undefined ||
      poster.type === this.type;

    const matchesYear =
      this.year === null ||
      this.year === undefined ||
      poster.year === this.year;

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

    return (
      matchesTitle &&
      matchesType &&
      matchesYear &&
      matchesCountries &&
      matchesGenre &&
      matchesLanguage &&
      matchesEditorPick
    );
  }
}
