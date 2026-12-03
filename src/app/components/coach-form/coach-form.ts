import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Coach } from '../../model/coach';
import { CoachService } from '../../service/coach.service';
import { httpError } from '../../service/http-error';
import { nonBlank, positive, integer, future } from '../../service/validators';
@Component({ selector: 'app-coach-form', standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], templateUrl: './coach-form.html' })
export class CoachForm implements OnInit {
  form: FormGroup;
  id: number | null = null;
  error = ''; loading = false; saving = false; loadFailed = false; optionError = false;
  pendingOptions = 0;
  constructor(private fb: FormBuilder, private service: CoachService,
    private route: ActivatedRoute, private router: Router) {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, nonBlank, Validators.maxLength(255)]],
      phone: ['', [Validators.pattern('[0-9]{8}')]],
      specialty: ['FITNESS', [Validators.required]]
    });
  }
  ngOnInit(): void {
    const param = this.route.snapshot.paramMap.get('id');
    if (param !== null) {
      this.id = Number(param);
      if (!Number.isSafeInteger(this.id) || this.id <= 0) { this.error = 'Identifiant invalide.'; this.loadFailed = true; return; }
      this.loading = true;
      this.service.getById(this.id).subscribe({
        next: item => {
          this.form.patchValue(item);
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
    const item: Coach = { fullName: v.fullName.trim(), phone: v.phone || null, specialty: v.specialty };
    this.error = ''; this.saving = true;
    const request = this.id === null ? this.service.add(item) : this.service.update(this.id, item);
    request.subscribe({
      next: () => { this.saving = false; this.router.navigate(['/coaches']); },
      error: err => { this.error = httpError(err, 'Enregistrement'); this.saving = false; }
    });
  }
}