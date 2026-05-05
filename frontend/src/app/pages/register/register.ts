import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './register.html',
})
export class Register {
  form = {
    name: '',
    email: '',
    password: '',
    role: 'user'
  };

  constructor(private api: Api) {}

  register() {
    this.api.register(this.form).subscribe({
      next: (res) => {
        alert('Registered Successfully!');
        console.log(res);
      },
      error: (err) => {
        alert('Registration Failed');
        console.log(err);
      }
    });
  }
}