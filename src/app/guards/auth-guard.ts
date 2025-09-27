import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../srvices/login-service';
import { Inject, inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {

  const loginService=inject(LoginService)

  const router=Inject(Router)
  if (loginService.isAuthenticated())
  {
    return true
  }
  else
  {
    router.navigate(['/'])
    return false;
  }

};
