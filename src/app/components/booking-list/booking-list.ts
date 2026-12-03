import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Booking } from '../../model/booking';
import { BookingService } from '../../service/booking.service';
import { httpError } from '../../service/http-error';
import { DisplayValuePipe } from '../../pipes/display-value.pipe';
import { RowActions } from '../row-actions/row-actions';
@Component({ selector: 'app-booking-list', standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RowActions, DisplayValuePipe],
  templateUrl: './booking-list.html' })
export class BookingList implements OnInit {
  items: Booking[] = [];
  search = '';
  error = '';
  message = '';
  loading = false;
  deleting = false;
  constructor(private service: BookingService) {}
  ngOnInit(): void { this.load(); }
  get filteredItems(): Booking[] {
    return this.items.filter(item => ((item.member?.fullName ?? '') + ' ' + (item.session?.title ?? '')).toLowerCase().includes(this.search.trim().toLowerCase()));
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