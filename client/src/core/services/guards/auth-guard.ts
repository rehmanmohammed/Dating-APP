import { CanActivateFn } from '@angular/router';
import { AccountService } from '../account-service';
import { inject } from '@angular/core';
import { ToastService } from '../toast-service';

export const authGuard: CanActivateFn = () => {

  const account=inject(AccountService);
  const toast=inject(ToastService);
  if(account.currentUser()) return true;
  else
  {
    toast.error('You shall not pass');
    return false;
  }
};
