import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';


@Component({
  selector: 'app-events',
  imports: [CommonModule],
  templateUrl: './events.html',
  standalone:true,
  styleUrl: './events.css',
})
export class Events implements OnInit{
  events:any[]=[];
  constructor(private api:Api, private cdr: ChangeDetectorRef){}

ngOnInit(){
  this.api.getEvents().subscribe((res:any)=>{
    this.events = res;
    this.cdr.detectChanges();
  })
}
  register(eventId:number){
    const user=JSON.parse(localStorage.getItem('user')||"{}")

    const data={
      user_id:user.id,
      event_id:eventId
    }
    this.api.registerEvents(data).subscribe(()=>{
      alert("Registered Successfully!!!")
    })
  }
}
