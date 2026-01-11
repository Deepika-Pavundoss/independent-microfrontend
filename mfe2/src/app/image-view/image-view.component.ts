import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-image-view',
  standalone: true,
  imports: [
    CommonModule,
    CardModule
  ],
  templateUrl: './image-view.component.html',
  styleUrl: './image-view.component.scss'
})
export class ImageViewComponent implements OnInit {

  searchText: string = '';

  ngOnInit(): void {
    this.searchText = (window as any).searchText;
  }

}
