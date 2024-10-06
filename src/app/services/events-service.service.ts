import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EventsServiceService {

  private baseUrl = 'http://localhost:8080/tag';
  
  constructor(private http: HttpClient) { }

  getUserEvents(userName: any): Observable<any> {
    return this.http.get(`${this.baseUrl}/events/${userName}`);
  }
  getUserFriendsEvents(userName: any): Observable<any> {
    return this.http.get(`${this.baseUrl}/events/friends/${userName}`);
  }
  getPeopleMayKnow(): Observable<any> {
    return this.http.get(`${this.baseUrl}/friends/all`);
  }

  follow(user : any): Observable<any> {
    console.log('inside service');
    console.log(user.userName);
    console.log(user.followerName);
    return this.http.post(`${this.baseUrl}/friends/request`, user);
  }

  getFriendsOfFriends(userName: any): Observable<any> {
    console.log('inside service');
    return this.http.get(`${this.baseUrl}/friends/${userName}`);
  }
}
