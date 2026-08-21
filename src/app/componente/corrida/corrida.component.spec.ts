import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorridaComponentComponent} from './corrida.component';
import { core } from '@angular/compiler';

describe('CorridaComponent', () => {
  let component: CorridaComponentComponent;
  let fixture: ComponentFixture<CorridaComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CorridaComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CorridaComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
