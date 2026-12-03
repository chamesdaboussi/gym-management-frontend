import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from '../../model/subscription';
import { SubscriptionService } from '../../service/subscription.service';
import { httpError } from '../../service/http-error';

@Component({
  selector: 'app-subscription-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './subscription-detail.html'
})
export class SubscriptionDetail implements OnInit {
  item?: Subscription;
  error = '';
  loading = true;

  constructor(private service: SubscriptionService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isSafeInteger(id) || id <= 0) {
      this.error = 'Identifiant invalide.';
      this.loading = false;
      return;
    }

    this.service.getById(id).subscribe({
      next: data => {
        this.item = data;
        this.loading = false;
      },
      error: err => {
        this.error = httpError(err, 'Recherche (ressource possiblement inexistante)');
        this.loading = false;
      }
    });
  }
}
