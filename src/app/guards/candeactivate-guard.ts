import { CanDeactivateFn } from '@angular/router';

interface canExit
{
  canDeactivate:()=>boolean;
}

export const candeactivateGuard: CanDeactivateFn<canExit> = (component, currentRoute, currentState, nextState) => {
  return component.canDeactivate();
};
