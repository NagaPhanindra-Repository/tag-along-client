import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditEventModelComponent } from './edit-event-model.component';

describe('EditEventModelComponent', () => {
  let component: EditEventModelComponent;
  let fixture: ComponentFixture<EditEventModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditEventModelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditEventModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
