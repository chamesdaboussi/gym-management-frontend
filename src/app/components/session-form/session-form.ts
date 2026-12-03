import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Session } from '../../model/session';
import { SessionService } from '../../service/session.service';
import { httpError } from '../../service/http-error';
import { nonBlank, positive, integer, future } from '../../service/validators';
import { Coach } from '../../model/coach';
import { CoachService } from '../../service/coach.service';
@Component({ selector: 'app-session-form', standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], templateUrl: './session-form.html' })
export class SessionForm implements OnInit {
  form: FormGroup;
  id: number | null = null;
  error = ''; loading = false; saving = false; loadFailed = false; optionError = false;
  pendingOptions = 1;
  coachOptions: Coach[] = [];
  constructor(private fb: FormBuilder, private service: SessionService,
    private route: ActivatedRoute, private router: Router, private coachService: CoachService) {
    this.form = this.fb.group({
      title: ['', [Validators.required, nonBlank, Validators.maxLength(255)]],
      date: ['', [Validators.required, future]],
      capacity: [1, [Validators.required, Validators.min(1), integer]],
      coachId: [null, [Validators.required]]
    });
  }
  ngOnInit(): void {
    this.coachService.getAll().subscribe({ next: data => { this.coachOptions = data; this.pendingOptions--; }, error: err => { this.error = httpError(err, 'Chargement des choix'); this.optionError = true; this.pendingOptions--; } });
    const param = this.route.snapshot.paramMap.get('id');
    if (param !== null) {
      this.id = Number(param);
      if (!Number.isSafeInteger(this.id) || this.id <= 0) { this.error = 'Identifiant invalide.'; this.loadFailed = true; return; }
      this.loading = true;
      this.service.getById(this.id).subscribe({
        next: item => {
          this.form.patchValue({ title: item.title, date: item.date.slice(0, 16), capacity: item.capacity, coachId: item.coach?.id ?? null });
          this.form.get('coachId')?.disable();
          this.loading = false;
        }, error: err => { this.error = httpError(err, 'Chargement (ressource possiblement inexistante)'); this.loadFailed = true; this.loading = false; }
      });
    }
  }
  invalid(name: string): boolean {
    const c = this.form.get(name); return !!(c?.invalid && c?.touched);
  }
  save(): void {
    if (this.loading || this.saving || this.loadFailed || this.optionError || this.pendingOptions) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    const item: Session = { title: v.title.trim(), date: v.date, capacity: v.capacity };
    this.error = ''; this.saving = true;
    const request = this.id === null ? this.service.add(v.coachId, item) : this.service.update(this.id, item);
    request.subscribe({
      next: () => { this.saving = false; this.router.navigate(['/sessions']); },
      error: err => { this.error = httpError(err, 'Enregistrement'); this.saving = false; }
    });
  }
}