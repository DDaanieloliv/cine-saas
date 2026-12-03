import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MoreLikeSection } from './more-like-section';

describe('MoreLikeSection', () => {
  let component: MoreLikeSection;
  let fixture: ComponentFixture<MoreLikeSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoreLikeSection],
    }).compileComponents();

    fixture = TestBed.createComponent(MoreLikeSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
