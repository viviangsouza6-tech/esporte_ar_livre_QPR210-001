import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorridalistComponent } from './corrida-list.component';

describe('CorridalistComponent', () => {
  let component: CorridalistComponent;
  let fixture: ComponentFixture<CorridalistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CorridalistComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CorridalistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
