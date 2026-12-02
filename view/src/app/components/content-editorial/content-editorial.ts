import { Component } from '@angular/core';
import { SideDetailsSection } from '../side-details-section/side-details-section';

@Component({
  imports: [ SideDetailsSection ],
  selector: 'app-content-editorial',
  styleUrl: './content-editorial.scss',
  templateUrl: './content-editorial.html',
})
export class ContentEditorial {


  // TODO: catch the collections related with the respective
  // content, create the number of row section which correspond
  // with the number of collections found, list those contents
  // in this rows and create other row with which contains the
  // contents filtered by all tags related to the current content.
}
