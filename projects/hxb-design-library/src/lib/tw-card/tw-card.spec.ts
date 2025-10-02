import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TwCard } from './tw-card';

describe('TwCard', () => {
  let component: TwCard;
  let fixture: ComponentFixture<TwCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TwCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TwCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
