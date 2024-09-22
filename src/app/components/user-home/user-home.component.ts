import { Component, HostListener, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { EventsServiceService } from 'src/app/services/events-service.service';
import { JwtServiceService } from 'src/app/services/jwt-service.service';

@Component({
  selector: 'app-user-home',
  templateUrl: './user-home.component.html',
  styleUrls: ['./user-home.component.css']
})
export class UserHomeComponent implements OnInit {
  events: Observable<any> = this.eventsService.getUserEvents(this.jwstService.getUserSubject().sub);
  userName :Observable<any> | undefined;
  friendsEvents: Observable<any> = this.eventsService.getUserFriendsEvents(this.jwstService.getUserSubject().sub);
 

  isNavbarFixed: boolean = false;

  @HostListener('window:scroll', ['$event']) onScroll() {
    if (window.scrollY > 100) {
      this.isNavbarFixed = true;
    } else {
      this.isNavbarFixed = false;
    }
  }

  constructor(private eventsService:EventsServiceService, private jwstService : JwtServiceService) { }

  ngOnInit() {
    this.userName = this.jwstService.getUserSubject().sub as any;
    this.events.forEach((res)=> console.log(res));
  }

}
