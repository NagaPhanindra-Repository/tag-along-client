import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { EventsServiceService } from 'src/app/services/events-service.service';
import {ReactiveFormsModule, UntypedFormGroup, UntypedFormBuilder, Validators} from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
    selector: 'app-create-event-model',
    templateUrl: './create-event-model.component.html',
    styleUrls: ['./create-event-model.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class CreateEventModelComponent implements OnInit {

 event :any;
   objectChanged: boolean = false;
   myForm: UntypedFormGroup ;
   constructor(private eventService : EventsServiceService, private fb: UntypedFormBuilder,
     public dialog : MatDialogRef<CreateEventModelComponent>
     ) { 
       this.myForm = this.fb.group({
         id: [''],
         eventname: [''],
         userName: [''],
         eventType: ['']
       });
   }
 
   ngOnInit(): void {
     this.eventService.currentEvent.subscribe( data => {
       this.event = data;
     })
     this.myForm = this.fb.group({
       id: [this.event.id],
       eventname: [this.event.eventname],
       userName: [this.event.userName],
       eventType: [this.event.eventType]
     });
     
   }
 
   onSubmit() {
     // if (this.objectChanged) {
       // Handle form submission logic here
       // console.log('Form submitted with changes:', this.myForm.value);
       this.eventService.createEvent(this.myForm.value).subscribe(() => {
         console.log('Success');
         this.dialog.close();
   
       }, error => {
         console.error('Registration error: ', error);
       });
       this.objectChanged = false;
       
       
     // } else {
     //   console.log('No changes were made, form not submitted.');
     // }
   }
 
 }
 