import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Plan } from '../../model/plan';
import { PlanService } from '../../service/plan.service';
import { httpError } from '../../service/http-error';
import { DurationPipe } from '../../pipes/duration.pipe';
@Component({ selector: 'app-plan-list', standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DurationPipe],
  templateUrl: './plan-list.html', styleUrl: './plan-list.css' })
export class PlanList implements OnInit {
  items: Plan[] = [];
  search = '';
  error = '';
  message = '';
  loading = false;
  deleting = false;
  constructor(private service: PlanService) {}
  ngOnInit(): void { this.load(); }
  get filteredItems(): Plan[] {
    return this.items.filter(item => item.name.toLowerCase().includes(this.search.trim().toLowerCase()));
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