import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContentEditorial } from './content-editorial';

describe('ContentEditorial', () => {
  let component: ContentEditorial;
  let fixture: ComponentFixture<ContentEditorial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContentEditorial],
    }).compileComponents();

    fixture = TestBed.createComponent(ContentEditorial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
