import { inject, Injectable, signal } from '@angular/core';
import { LoginCreds, RegisterCreds, User } from '../../types/user';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccountService {

  currentUser=signal<User| null>(null);

  private http=inject(HttpClient)

  baseUrl="https://localhost:5001/api/";

logIn(creds: LoginCreds) {
  return this.http
    .post<User>(this.baseUrl + 'account/login', creds)
    .pipe(
      tap((user: User) => {
        this.setCurrentUser(user);
      })
    );
}

register(creds: RegisterCreds)
{
  return this.http.post<User>(this.baseUrl+"account/register",creds)
  .pipe(tap(user=>
  {
    if(user)
    {
      this.setCurrentUser(user);
    }

    }))
}


  logout()
  {
    localStorage.removeItem('user')
    this.currentUser.set(null);
  }

  setCurrentUser(user: User)
  {
    localStorage.setItem('user',JSON.stringify(user))
    this.currentUser.set(user);
  }


}
