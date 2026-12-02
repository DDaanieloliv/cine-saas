import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SideDetailsSection } from './side-details-section';

describe('SideDetailsSection', () => {
  let component: SideDetailsSection;
  let fixture: ComponentFixture<SideDetailsSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideDetailsSection],
    }).compileComponents();

    fixture = TestBed.createComponent(SideDetailsSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
