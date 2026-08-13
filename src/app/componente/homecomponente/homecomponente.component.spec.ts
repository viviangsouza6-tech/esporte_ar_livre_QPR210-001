import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomecomponenteComponent } from './homecomponente.component';

describe('HomecomponenteComponent', () => {
  let component: HomecomponenteComponent;
  let fixture: ComponentFixture<HomecomponenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomecomponenteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HomecomponenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
