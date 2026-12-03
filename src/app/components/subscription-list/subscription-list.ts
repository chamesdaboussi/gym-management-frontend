import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from '../../model/subscription';
import { SubscriptionService } from '../../service/subscription.service';
import { httpError } from '../../service/http-error';
import { DisplayValuePipe } from '../../pipes/display-value.pipe';

@Component({
  selector: 'app-subscription-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DisplayValuePipe],
  templateUrl: './subscription-list.html'
})
export class SubscriptionList implements OnInit {
  items: Subscription[] = [];
  search = '';
  error = '';
  message = '';
  loading = false;

  constructor(private service: SubscriptionService) {}

  ngOnInit(): void { this.load(); }

  get filteredItems(): Subscription[] {
    return this.items.filter(item => ((item.member?.fullName ?? '') + ' ' + (item.plan?.name ?? '')).toLowerCase().includes(this.search.trim().toLowerCase()));
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.service.getAll().subscribe({
      next: data => { this.items = data; this.loading = false; },
      error: err => { this.error = httpError(err, 'Chargement'); this.loading = false; }
    });
  }
}