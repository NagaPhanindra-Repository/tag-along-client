import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { EventsServiceService } from 'src/app/services/events-service.service';

@Component({
  selector: 'app-user-home',
  templateUrl: './user-home.component.html',
  styleUrls: ['./user-home.component.css']
})
export class UserHomeComponent implements OnInit {
  events :Observable<any> | undefined;

  constructor(private eventsService:EventsServiceService) { }

  ngOnInit() {
    this.eventsService.getUserEvents('neelima').subscribe((res)=> this.events=res);
    console.log(this.events);
  }

}
