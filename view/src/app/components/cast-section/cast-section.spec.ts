import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CastSection } from './cast-section';

describe('CastSection', () => {
  let component: CastSection;
  let fixture: ComponentFixture<CastSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CastSection],
    }).compileComponents();

    fixture = TestBed.createComponent(CastSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
