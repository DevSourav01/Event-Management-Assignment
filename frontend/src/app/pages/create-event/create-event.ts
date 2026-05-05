import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-event',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-event.html',
})
export class CreateEvent {
  eventData = {
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    price: 0,
    privacy: 'public',
    user_id: 0
  };

  constructor(private api: Api, private router: Router) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (user.role === 'organizer') {
      this.eventData.user_id = user.id;
    }
  }

 createEvent() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  console.log('Logged user:', user);

  if (user.role !== 'organizer') {
    alert('Only organizer can create events');
    return;
  }

  this.eventData.user_id = user.id;

  this.api.createEvents(this.eventData).subscribe({
    next: () => {
      alert('Event created successfully');
      this.router.navigate(['/all-events']);
    },
    error: (err) => {
      console.log('Create event error:', err);
      alert('Only organizer can create events');
    }
  });
}
}