import { RouterOutlet, Routes } from '@angular/router';
import { Home } from '../features/home/home';
import { MemberList } from '../features/home/members/member-list/member-list';
import { MemberDetailed } from '../features/home/members/member-detailed/member-detailed';
import { Lists } from '../features/home/lists/lists';
import { Messages } from '../features/home/messages/messages';
import { authGuard } from '../core/services/guards/auth-guard';

export const routes: Routes = [
  {path:'',component:Home},
  {
    path:'',
    runGuardsAndResolvers:'always',
    canActivate:[authGuard],
    children:
    [
      {path:'members',component:MemberList,canActivate:[authGuard]},
      {path:'members/:id',component:MemberDetailed},
      {path:'lists',component:Lists},
      {path:'messages',component:Messages},
    ]
  },
  {path:'**',component:Home}
];
