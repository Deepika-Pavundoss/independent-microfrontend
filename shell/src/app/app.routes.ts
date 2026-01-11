import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { AppComponent } from './app.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/search',
        pathMatch: 'full'
    },
    {
        path: 'details/:id',
        component: AppComponent
    },
    // {
    //     path: 'details/:search',
    //     component: SearchBarComponent
    // },
    {
        path: 'search',
        component: SearchBarComponent
    },
    {
        path: 'mfe1',
        loadComponent: () => loadRemoteModule('mfe1', './DetailComponent').then((m) => m.DetailComponent),
    },
    {
        path: 'mfe2',
        loadComponent: () => loadRemoteModule('mfe2', './ImageViewComponent').then((m) => m.ImageViewComponent),
    },
];
