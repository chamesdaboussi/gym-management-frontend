import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({ selector: 'app-row-actions', standalone: true, imports: [CommonModule, RouterLink],
  templateUrl: './row-actions.html' })
export class RowActions {
  @Input() id!: number;
  @Input() path = '';
  @Input() editable = true;
  @Input() busy = false;
  @Output() remove = new EventEmitter<number>();
  deleteItem(): void { this.remove.emit(this.id); }
}