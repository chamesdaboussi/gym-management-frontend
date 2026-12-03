import { Routes } from '@angular/router';
import { CoachList } from '../components/coach-list/coach-list';
import { CoachForm } from '../components/coach-form/coach-form';
import { CoachDetail } from '../components/coach-detail/coach-detail';
export const coachRoutes: Routes = [
{path:'coaches',component:CoachList},
{path:'coaches/add',component:CoachForm},
{path:'coaches/edit/:id',component:CoachForm},
{path:'coaches/:id',component:CoachDetail}
];
