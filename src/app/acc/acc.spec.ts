import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Acc } from './acc';

describe('Acc', () => {
  let component: Acc;
  let fixture: ComponentFixture<Acc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Acc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Acc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
