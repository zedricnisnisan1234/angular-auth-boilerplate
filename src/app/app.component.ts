import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AccountService } from './_services';
import { Account } from './_models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  account: Account | null = null;

  constructor(private accountService: AccountService, private router: Router) {}

  ngOnInit() {
    this.accountService.account.subscribe(x => this.account = x);
  }

  get isAdmin() {
    return this.account?.role === 'Admin';
  }

  logout() {
    this.accountService.logout();
  }
}