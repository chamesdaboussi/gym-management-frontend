import { Routes } from '@angular/router';
import { SessionList } from '../components/session-list/session-list';
import { SessionForm } from '../components/session-form/session-form';
import { SessionDetail } from '../components/session-detail/session-detail';
export const sessionRoutes: Routes = [
{path:'sessions',component:SessionList},
{path:'sessions/add',component:SessionForm},
{path:'sessions/edit/:id',component:SessionForm},
{path:'sessions/:id',component:SessionDetail}
];
