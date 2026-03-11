import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { About } from './dashboard/about/about';
import { Login } from './login/login';
import { Profile } from './profile/profile';
import { Counter } from './counter/counter';
import { Timer } from './timer/timer';
import { Dashboard } from './dashboard/dashboard';
import { Contact } from './dashboard/contact/contact';
import { UserLoging } from './dashboard/user-loging/user-loging';


export const routes: Routes = [
  { path: '', component: Login },
  { path: 'about', component: About },
  { path:'login', component: UserLoging },
  { path: 'contact', component: Contact },
  { path: 'profile', component: Profile },
  { path: 'counter', component: Counter },
  { path: 'timer', component: Timer },
  { path: 'dashboard', component: Dashboard },
  { path: '**', redirectTo: 'about' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
