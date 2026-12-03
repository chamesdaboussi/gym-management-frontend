import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Booking } from '../../model/booking';
import { BookingService } from '../../service/booking.service';
import { httpError } from '../../service/http-error';
import { nonBlank, positive, integer, future } from '../../service/validators';
import { Member } from '../../model/member';
import { MemberService } from '../../service/member.service';
import { Session } from '../../model/session';
import { SessionService } from '../../service/session.service';
@Component({ selector: 'app-booking-form', standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], templateUrl: './booking-form.html' })
export class BookingForm implements OnInit {
  form: FormGroup;
  id: number | null = null;
  error = ''; loading = false; saving = false; loadFailed = false; optionError = false;
  pendingOptions = 2;
  memberOptions: Member[] = [];
  sessionOptions: Session[] = [];
  constructor(private fb: FormBuilder, private service: BookingService,
    private route: ActivatedRoute, private router: Router, private memberService: MemberService, private sessionService: SessionService) {
    this.form = this.fb.group({
      memberId: [null, [Validators.required]],
      sessionId: [null, [Validators.required]]
    });
  }
  ngOnInit(): void {
    this.memberService.getAll().subscribe({ next: data => { this.memberOptions = data; this.pendingOptions--; }, error: err => { this.error = httpError(err, 'Chargement des choix'); this.optionError = true; this.pendingOptions--; } });
    this.sessionService.getAll().subscribe({ next: data => { this.sessionOptions = data; this.pendingOptions--; }, error: err => { this.error = httpError(err, 'Chargement des choix'); this.optionError = true; this.pendingOptions--; } });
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
    const request = this.service.add(v.memberId, v.sessionId);
    request.subscribe({
      next: () => { this.saving = false; this.router.navigate(['/bookings']); },
      error: err => { this.error = httpError(err, 'Enregistrement'); this.saving = false; }
    });
  }
}