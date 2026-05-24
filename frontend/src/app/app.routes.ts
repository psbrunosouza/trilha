import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { guestGuard } from './auth/guest.guard';
import { AppShellComponent } from './components/app-shell/app-shell';
import { AccessPageComponent } from './pages/access/access.page';
import { ExplorePageComponent } from './pages/explore/explore.page';
import { HomePageComponent } from './pages/home/home.page';
import { NotificationsPageComponent } from './pages/notifications/notifications.page';
import { OrganizationPageComponent } from './pages/organization/organization.page';
import { OrganizationsPageComponent } from './pages/organizations/organizations.page';
import { ProfilePageComponent } from './pages/profile/profile.page';
import { ProjectPageComponent } from './pages/project/project.page';

export const routes: Routes = [
  { path: 'access', component: AccessPageComponent, canMatch: [guestGuard] },
  {
    path: '',
    component: AppShellComponent,
    canMatch: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'feed' },
      { path: 'feed', component: HomePageComponent },
      { path: 'home', pathMatch: 'full', redirectTo: 'feed' },
      { path: 'explore', component: ExplorePageComponent },
      { path: 'notifications', component: NotificationsPageComponent },
      { path: 'profile', component: ProfilePageComponent },
      { path: 'organizations', component: OrganizationsPageComponent },
      { path: 'organizations/:id', component: OrganizationPageComponent },
      { path: 'projects/new', component: ProjectPageComponent },
      { path: 'projects/:id', component: ProjectPageComponent }
    ]
  },
  { path: '**', redirectTo: 'access' }
];
