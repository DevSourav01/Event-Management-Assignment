import { Routes } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { Events } from './pages/events/events';
import { CreateEvent } from './pages/create-event/create-event';

export const routes: Routes = [
    {path:'register', component:Register},
    {path:'login', component:Login},
    {path:'all-events', component:Events},
    {path:'create-events', component:CreateEvent},
    {path:'',redirectTo:"login",pathMatch:'full'},
];
