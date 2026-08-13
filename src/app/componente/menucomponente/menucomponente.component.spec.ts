import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenucomponenteComponent } from './menucomponente.component';

describe('MenucomponenteComponent', () => {
  let component: MenucomponenteComponent;
  let fixture: ComponentFixture<MenucomponenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenucomponenteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MenucomponenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
