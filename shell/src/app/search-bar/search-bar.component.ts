import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputTextModule
  ],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss'
})
export class SearchBarComponent {

  searchText: string = '';

  constructor(
    private router: Router,
  ) { }

  onSubmit() {
    const trimmedValue = this.searchText.trim();
    if (!trimmedValue) {
      return;
    }
    this.router.navigate([`/details/${trimmedValue}`]);
  }

}
