import { Pipe, PipeTransform } from '@angular/core';
@Pipe({name:'reference',standalone:true})
export class ReferencePipe implements PipeTransform { transform(id:number|null|undefined):string { return id == null ? '—' : '#' + String(id).padStart(4,'0'); } }
