import { Member } from './member';
import { Session } from './session';
export interface Booking { id?: number; bookingDate: string; member: Member | null; session: Session | null; }
