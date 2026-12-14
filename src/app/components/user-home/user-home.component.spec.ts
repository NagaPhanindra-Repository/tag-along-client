import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { of } from 'rxjs';
import { EventsServiceService } from '../../services/events-service.service';
import { JwtServiceService } from '../../services/jwt-service.service';

import { UserHomeComponent } from './user-home.component';

describe('UserHomeComponent', () => {
  let component: UserHomeComponent;
  let fixture: ComponentFixture<UserHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserHomeComponent ],
      imports: [CommonModule, MatButtonModule, MatIconModule],
      providers: [
        { provide: MatDialog, useValue: {} },
        { provide: JwtServiceService, useValue: { getUserSubject: () => ({ sub: 'tester' }) } },
        { provide: EventsServiceService, useValue: {
          getUserEvents: () => of([]), getUserFriendsEvents: () => of([]), getFriendsOfFriends: () => of([])
        } }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
