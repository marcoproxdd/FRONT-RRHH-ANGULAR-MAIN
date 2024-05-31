import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ViewUsersComponent } from './view-users/view-users.component';


const user: Routes = [
  {
    path: "",
    children: [
      {
        path: 'view',
        component: ViewUsersComponent
      }
    ]
  }
]

@NgModule({
  imports: [RouterModule.forChild(user)],
  exports: [RouterModule],
})
export class userRoutingModule {}
