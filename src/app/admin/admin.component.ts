import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountService } from '../_services';
import { Account } from '../_models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.component.html'
})
export class AdminComponent implements OnInit {
  accounts: Account[] = [];
  loading = false;

  constructor(private accountService: AccountService) {}

  ngOnInit() {
    this.loading = true;
    this.accountService.getAll()
      .subscribe(accounts => {
        this.accounts = accounts;
        this.loading = false;
      });
  }

  deleteAccount(id: string) {
    if (!confirm('Are you sure?')) return;
    this.accountService.delete(id).subscribe(() => {
      this.accounts = this.accounts.filter(x => x.id !== id);
    });
  }
}