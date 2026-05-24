import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AccountService } from '../_services';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  loading = false;
  submitted = false;
  error = '';
  returnUrl = '/home';

  constructor(
    private fb: FormBuilder,
    private accountService: AccountService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    if (this.accountService.accountValue) {
      this.router.navigate(['/home']);
    }
  }

  ngOnInit() {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/home';
  }

  get f() { return this.form.controls; }

  onSubmit() {
  this.submitted = true;
  this.error = '';
  if (this.form.invalid) return;
  this.loading = true;
  this.accountService.login(this.f['email'].value, this.f['password'].value)
    .subscribe({
      next: (account) => {
        console.log('Account saved:', account);
        console.log('Role:', account.role);
        this.router.navigate([this.returnUrl]);
      },
      error: err => {
        this.error = err;
        this.loading = false;
      }
    });
}
}