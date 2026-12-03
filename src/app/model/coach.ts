export type Specialty = 'FITNESS' | 'YOGA' | 'BOXING' | 'CARDIO' | 'CROSSFIT';
export interface Coach { id?: number; fullName: string; phone: string | null; specialty: Specialty; }
