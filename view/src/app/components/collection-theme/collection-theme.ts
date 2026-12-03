import { Component, inject } from '@angular/core';
import { PosterGrid } from '../poster-grid/poster-grid';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [ PosterGrid ],
  selector: 'app-collection-theme',
  styleUrl: './collection-theme.scss',
  templateUrl: './collection-theme.html',
})
export class CollectionTheme {

  private route = inject(ActivatedRoute)

  protected themeCollectionId: number | null = null;

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      const theme = params.get('theme');

      this.themeCollectionId = theme !== null
        ? Number(theme)
        : null;
    })
  }
}
