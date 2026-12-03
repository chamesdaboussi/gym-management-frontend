import { Routes } from '@angular/router';
import { SubscriptionList } from '../components/subscription-list/subscription-list';
import { SubscriptionForm } from '../components/subscription-form/subscription-form';
import { SubscriptionDetail } from '../components/subscription-detail/subscription-detail';
export const subscriptionRoutes: Routes = [
{path:'subscriptions',component:SubscriptionList},
{path:'subscriptions/add',component:SubscriptionForm},
{path:'subscriptions/:id',component:SubscriptionDetail}
];
