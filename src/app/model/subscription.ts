import { Member } from './member';
import { Plan } from './plan';
export interface Subscription { id?: number; startDate: string; endDate: string; member: Member | null; plan: Plan | null; }
