import { loadRemoteModule } from '@angular-architects/native-federation';
import { CommonModule, NgComponentOutlet } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    NgComponentOutlet,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'shell';
  left$: Promise<any> | null = null;
  right$: Promise<any> | null = null;

  constructor(
    private router: Router,
  ) { }

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event) => {
      this.loadComponentsBasedOnRoute((event as NavigationEnd).url);
    });
  }

  loadComponentsBasedOnRoute(url: string) {
    console.log(url)
    if (url.includes('/details')) {
      const search = this.extractSearch(url);
      console.log(search);
      (window as any).searchText = search;
      this.left$ = loadRemoteModule('mfe1', './DetailComponent').then(m => m.DetailComponent);
      this.right$ = loadRemoteModule('mfe2', './ImageViewComponent').then(m => m.ImageViewComponent);
    } else {
      this.left$ = null;
      this.right$ = null;
    }
  }

  extractSearch(url: string): string {
    const match = url.match(/\/details\/(.+)/);
    return match ? decodeURIComponent(match[1]) : '';
  }
}
