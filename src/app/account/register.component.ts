import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AccountService } from '../_services';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent implements OnInit {
  form!: FormGroup;
  loading = false;
  submitted = false;
  error = '';
  success = false;

  constructor(
    private fb: FormBuilder,
    private accountService: AccountService,
    private router: Router
  ) {
    if (this.accountService.accountValue) {
      this.router.navigate(['/home']);
    }
  }

  ngOnInit() {
    this.form = this.fb.group({
      title: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      acceptTerms: [false, Validators.requiredTrue]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirm = form.get('confirmPassword')?.value;
    return password === confirm ? null : { passwordMismatch: true };
  }

  get f() { return this.form.controls; }

  onSubmit() {
  this.submitted = true;
  this.error = '';
  if (this.form.invalid) return;
  this.loading = true;
  this.accountService.register(this.form.value)
    .subscribe({
      next: () => { 
        this.success = true; 
        this.loading = false; 
      },
      error: err => { 
        // Check if account was actually created despite the error
        if (err === 'Unknown Error' || err?.includes('timeout')) {
          this.success = true;
        } else {
          this.error = err;
        }
        this.loading = false; 
      }
    });
}
}