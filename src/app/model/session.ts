import { Coach } from './coach';
export interface Session { id?: number; title: string; date: string; capacity: number; coach?: Coach | null; }
