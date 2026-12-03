import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from '../../model/subscription';
import { SubscriptionService } from '../../service/subscription.service';
import { httpError } from '../../service/http-error';
import { nonBlank, positive, integer, future } from '../../service/validators';
import { Member } from '../../model/member';
import { MemberService } from '../../service/member.service';
import { Plan } from '../../model/plan';
import { PlanService } from '../../service/plan.service';
@Component({ selector: 'app-subscription-form', standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], templateUrl: './subscription-form.html' })
export class SubscriptionForm implements OnInit {
  form: FormGroup;
  id: number | null = null;
  error = ''; loading = false; saving = false; loadFailed = false; optionError = false;
  pendingOptions = 2;
  memberOptions: Member[] = [];
  planOptions: Plan[] = [];
  constructor(private fb: FormBuilder, private service: SubscriptionService,
    private route: ActivatedRoute, private router: Router, private memberService: MemberService, private planService: PlanService) {
    this.form = this.fb.group({
      memberId: [null, [Validators.required]],
      planId: [null, [Validators.required]]
    });
  }
  ngOnInit(): void {
    this.memberService.getAll().subscribe({ next: data => { this.memberOptions = data; this.pendingOptions--; }, error: err => { this.error = httpError(err, 'Chargement des choix'); this.optionError = true; this.pendingOptions--; } });
    this.planService.getAll().subscribe({ next: data => { this.planOptions = data; this.pendingOptions--; }, error: err => { this.error = httpError(err, 'Chargement des choix'); this.optionError = true; this.pendingOptions--; } });
  }
  invalid(name: string): boolean {
    const c = this.form.get(name); return !!(c?.invalid && c?.touched);
  }
  save(): void {
    if (this.loading || this.saving || this.loadFailed || this.optionError || this.pendingOptions) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const v = this.form.getRawValue();

    this.error = ''; this.saving = true;
    const request = this.service.add(v.memberId, v.planId);
    request.subscribe({
      next: () => { this.saving = false; this.router.navigate(['/subscriptions']); },
      error: err => { this.error = httpError(err, 'Enregistrement'); this.saving = false; }
    });
  }
}