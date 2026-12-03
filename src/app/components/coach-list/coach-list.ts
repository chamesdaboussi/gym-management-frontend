import { ReferencePipe } from '../../pipes/reference.pipe';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Coach } from '../../model/coach';
import { CoachService } from '../../service/coach.service';
import { httpError } from '../../service/http-error';
import { RowActions } from '../row-actions/row-actions';
@Component({ selector: 'app-coach-list', standalone: true,
  imports: [ReferencePipe, CommonModule, FormsModule, RouterLink, RowActions],
  templateUrl: './coach-list.html' })
export class CoachList implements OnInit {
  items: Coach[] = [];
  search = '';
  error = '';
  message = '';
  loading = false;
  deleting = false;
  constructor(private service: CoachService) {}
  ngOnInit(): void { this.load(); }
  get filteredItems(): Coach[] {
    return this.items.filter(item => (item.fullName + ' ' + item.specialty).toLowerCase().includes(this.search.trim().toLowerCase()));
  }
  load(): void {
    this.loading = true; this.error = '';
    this.service.getAll().subscribe({
      next: data => { this.items = data; this.loading = false; },
      error: err => { this.error = httpError(err, 'Chargement'); this.loading = false; }
    });
  }
  deleteItem(id: number): void {
    if (this.deleting || !confirm('Confirmer la suppression ?')) return;
    this.deleting = true; this.error = ''; this.message = '';
    this.service.delete(id).subscribe({
      next: () => { this.items = this.items.filter(item => item.id !== id); this.message = 'Suppression réussie.'; this.deleting = false; },
      error: err => { this.error = httpError(err, 'Suppression'); this.deleting = false; }
    });
  }
}