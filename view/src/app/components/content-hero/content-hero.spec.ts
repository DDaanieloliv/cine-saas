import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContentHero } from './content-hero';

describe('ContentHero', () => {
  let component: ContentHero;
  let fixture: ComponentFixture<ContentHero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentHero],
    }).compileComponents();

    fixture = TestBed.createComponent(ContentHero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
