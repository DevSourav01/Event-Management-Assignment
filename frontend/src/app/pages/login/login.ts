import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
})
export class Login {
  form = {
    email: '',
    password: '',
  };
  constructor(
    private api: Api,
    private router: Router,
  ) {}

  login() {
  this.api.login(this.form).subscribe(
    (res: any) => {
      console.log(res);

      const user = res.user;

      localStorage.setItem('user', JSON.stringify(user));

      const role = user.role?.toLowerCase();

      if (role === 'user') {
        this.router.navigate(['/all-events']);
      } else if (role === 'organizer') {
        this.router.navigate(['/create-events']);
      }
    },
    () => {
      alert('Invalid Credentials');
    }
  );
}
}
