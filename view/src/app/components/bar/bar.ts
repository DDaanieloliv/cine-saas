import {
  Component,
  ElementRef,
  EventEmitter,
  HostBinding,
  HostListener,
  Output,
} from '@angular/core';
import { NavigationOption } from '../navigation-option/navigation-option';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  imports: [NavigationOption],
  selector: 'app-bar',
  styleUrl: './bar.scss',
  templateUrl: './bar.html',
})
export class Bar {

  protected menuOpen = false;

  protected showInput = false;

  @Output()
  public toSearch: EventEmitter<string> = new EventEmitter<string>();

  @HostBinding('class.is_scrolled')
  protected is_scrolled = false;

  @HostBinding('class.menu_open')
  protected get isMenuOpen(): boolean {
    return this.menuOpen;
  }

  constructor(
    private elementRef: ElementRef,
    private router: Router,
  ) {
    this.router.events
    .pipe(filter(event => event instanceof NavigationEnd))
    .subscribe(() => this.closeMenu());
  }

  protected toggleMenu(): void {
    this.menuOpen = !this.menuOpen;

    if (this.menuOpen) {
      this.showInput = false;
    }
  }

  private closeMenu(): void {
    this.menuOpen = false;
  }


  protected launchInputElement(): void {
    this.showInput = !this.showInput;

    if (this.showInput) {
      const input = document.querySelector<HTMLInputElement>('#inputElement');
      input?.focus();

      this.onConfirmSearch()
    }
  }

  protected searchInBrowsePage(value: string) {
    this.toSearch.emit(value);
  }

  protected onConfirmSearch() {
    const element = document.querySelector<HTMLInputElement>('#inputElement');
    element?.addEventListener('keyup', (event) => {
      if (event.key === "Enter") {
        this.searchInBrowsePage(element.value)
      }
    });
  }

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    this.is_scrolled = window.scrollY > 0;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const searchContainer = this.elementRef.nativeElement
      .querySelector('.search_container');

    if (!searchContainer?.contains(event.target as Node)) {
      this.showInput = false;
    }
  }

}
