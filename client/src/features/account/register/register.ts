import { Component, inject, output } from '@angular/core';
import { RegisterCreds } from '../../../types/user';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../../core/services/account-service';
import { errorContext } from 'rxjs/internal/util/errorContext';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  protected creds={} as RegisterCreds;
  cancelRegister=output<boolean>();
  protected account = inject(AccountService);


register()
{
  const user=this.account.register(this.creds).subscribe(
    {
    next:
     response=>
      {
        console.log(response);
        this.cancel();
      },
    error: error=>console.log(error)
    }
    )
 }
cancel()
{
  return this.cancelRegister.emit(false);
}
}
