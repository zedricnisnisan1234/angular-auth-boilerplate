import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountService } from '../_services';
import { Account } from '../_models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {
  account: Account | null = null;

  constructor(private accountService: AccountService) {}

  ngOnInit() {
    this.accountService.account.subscribe(x => this.account = x);
  }
}