import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { of } from 'rxjs';
import { EventsServiceService } from '../../services/events-service.service';

import { CreateEventModelComponent } from './create-event-model.component';

describe('CreateEventModelComponent', () => {
  let component: CreateEventModelComponent;
  let fixture: ComponentFixture<CreateEventModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateEventModelComponent ],
      imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule],
      providers: [
        { provide: MatDialogRef, useValue: { close: jasmine.createSpy('close') } },
        { provide: EventsServiceService, useValue: { currentEvent: of({ id: 1, eventname: 'Dinner', userName: 'tester', eventType: 'food' }) } }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateEventModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
