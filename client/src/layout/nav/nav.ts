import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../core/services/account-service';
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { ToastService } from '../../core/services/toast-service';
import { LoginCreds } from '../../types/user';

@Component({
  selector: 'app-nav',
  imports: [FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrl: './nav.css'
})
export class Nav {
  protected accountService = inject(AccountService)
  protected creds: LoginCreds = {
    email: '',
    password: ''
  }
  protected router=inject(Router);
  protected toaster=inject(ToastService);

  login() {
    this.accountService.logIn(this.creds).subscribe({
      next: result => {
        this.router.navigateByUrl('/members');
        this.toaster.success('Login Succesful')
        this.creds = {email:'',password:''};
      },
      error: error => {
        this.toaster.error(error.error);
      }
    })
  }

  logout() {
    this.accountService.logout();
    this.toaster.success("Logged Out")
    this.router.navigateByUrl('/');
  }
}
