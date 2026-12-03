import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Coach } from '../../model/coach';
import { CoachService } from '../../service/coach.service';
import { httpError } from '../../service/http-error';
@Component({ selector: 'app-coach-detail', standalone: true, imports: [CommonModule, RouterLink], templateUrl: './coach-detail.html' })
export class CoachDetail implements OnInit {
  item?: Coach; error = ''; loading = true;
  constructor(private service: CoachService, private route: ActivatedRoute) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isSafeInteger(id) || id <= 0) { this.error = 'Identifiant invalide.'; this.loading = false; return; }
    this.service.getById(id).subscribe({ next: data => { this.item = data; this.loading = false; }, error: err => { this.error = httpError(err, 'Recherche (ressource possiblement inexistante)'); this.loading = false; } });
  }
}