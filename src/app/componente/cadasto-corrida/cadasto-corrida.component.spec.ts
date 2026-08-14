import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadastoCorridaComponent } from './cadasto-corrida.component';

describe('CadastoCorridaComponent', () => {
  let component: CadastoCorridaComponent;
  let fixture: ComponentFixture<CadastoCorridaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastoCorridaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CadastoCorridaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
