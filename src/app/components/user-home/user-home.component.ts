import { Component, HostListener, OnInit } from '@angular/core';
import { observable, Observable } from 'rxjs';
import { Follow } from 'src/app/model/follow';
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
  peopleMayKnow: Observable<any> = this.eventsService.getFriendsOfFriends(this.jwstService.getUserSubject().sub);
  followerRequest  = new Follow();
  followSentTo :Observable<any> | undefined;

  disabledButtons: boolean[] = [];
 

  isNavbarFixed: boolean = false;

  @HostListener('window:scroll', ['$event']) onScroll() {
    if (window.scrollY > 100) {
      this.isNavbarFixed = true;
    } else {
      this.isNavbarFixed = false;
    }
  }

  constructor(private eventsService:EventsServiceService, private jwstService : JwtServiceService) { 
    
  }

  ngOnInit() {
    this.userName = this.jwstService.getUserSubject().sub as any;
    this.events.forEach((res)=> console.log(res));
    this.peopleMayKnow.forEach((res)=> console.log(res))
   
  }

  followRequest(followerName : any, index : number){
     this.followerRequest.userName = this.jwstService.getUserSubject().sub;
    this.followerRequest.followerName = followerName;
    this.followerRequest.requestType = 'follow';
    console.log('inside it');
    this.eventsService.follow(this.followerRequest).subscribe(() => {
      console.log('Success');
      this.followSentTo = followerName;
      this.disabledButtons[index] = true;

    }, error => {
      console.error('Registration error: ', error);
    });
  }

}
