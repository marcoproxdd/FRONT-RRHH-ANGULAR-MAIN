import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ViewUsersComponent } from './view-users/view-users.component';
import { userRoutingModule } from './user-routing.module';
import { SharedModule } from "../../shared/shared.module";



@NgModule({
    declarations: [
        ViewUsersComponent
    ],
    imports: [
        CommonModule, userRoutingModule,
        SharedModule
    ]
})
export class UserModule { }
