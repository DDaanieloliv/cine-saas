import { Component, inject } from '@angular/core';
import { PosterGrid } from '../poster-grid/poster-grid';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from '../../core/services/http.service';

@Component({
  imports: [ PosterGrid ],
  selector: 'app-collection-theme',
  styleUrl: './collection-theme.scss',
  templateUrl: './collection-theme.html',
})
export class CollectionTheme {

  private route = inject(ActivatedRoute)

  private service = inject(HttpService)

  protected themeCollectionName: string = '';

  protected themeCollectionId: number | null = null;

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      const theme = params.get('theme');

      this.themeCollectionId = theme !== null
        ? Number(theme)
        : null;
    })

    const h1Id = this.themeCollectionId;
    console.log(`h1Id => ${h1Id}`);

    if (h1Id !== null) {
      const h1Collection = this.service.getCollectionById(h1Id);
      console.log(`h1Collection => ${h1Collection}`);
      this.themeCollectionName = h1Collection.name;
    } else {
      console.log(`h1Id => ${h1Id}`);
    }
  }
}
