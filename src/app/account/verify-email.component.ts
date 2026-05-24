import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { AccountService } from '../_services';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './verify-email.component.html'
})
export class VerifyEmailComponent implements OnInit {
  verifying = true;
  success = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private accountService: AccountService
  ) {}

  ngOnInit() {
    const token = this.route.snapshot.queryParams['token'];
    if (!token) {
      this.error = 'No verification token provided.';
      this.verifying = false;
      return;
    }
    this.accountService.verifyEmail(token)
      .subscribe({
        next: () => { this.success = true; this.verifying = false; },
        error: err => { this.error = err; this.verifying = false; }
      });
  }
}