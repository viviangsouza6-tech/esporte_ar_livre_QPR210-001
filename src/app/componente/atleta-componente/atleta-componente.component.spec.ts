import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtletaComponenteComponent } from './atleta-componente.component';

describe('AtletaComponenteComponent', () => {
  let component: AtletaComponenteComponent;
  let fixture: ComponentFixture<AtletaComponenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtletaComponenteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AtletaComponenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
