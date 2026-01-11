# independent-microfrontend

# Creating individual applications

## Host Application
ng new shell --routing --style=scss

## Remote Application - mfe1
ng new mfe1 --routing --style=scss

## Remote Application - mfe2
ng new mfe2 --routing --style=scss

# Configuring Native Federation

## Shell App
cd mfe1
npm i @angular-architects/native-federation@^17.1.8 -D
ng add @angular-architects/native-federation --port 5000 --project shell

## MFE1 App
cd mfe2
npm i @angular-architects/native-federation@^17.1.8 -D
ng g @angular-architects/native-federation:init --project mfe1 --port 5001 --type remote

## MFE2 App
cd shell
npm i @angular-architects/native-federation@^17.1.8 -D
ng g @angular-architects/native-federation:init --project mfe2 --port 5002 --type remote

# Configure Remote Apps in Shell App
1. Notice AppComponent is exposed as Component in each of the remote apps
2. Create federation.manifest.json in Shell : src/assets/federation.manifest.json with below configuration for the 2 remote apps
{
    "mfe1": "http://localhost:5001/remoteEntry.json",
    "mfe2": "http://localhost:5002/remoteEntry.json"
}
3. Configure federation.manifest.json in Shell's main.ts
So your main.ts looks like below:

import { initFederation } from '@angular-architects/native-federation';

initFederation('/assets/federation.manifest.json')
  .catch(err => console.error(err))
  .then(_ => import('./bootstrap'))
  .catch(err => console.error(err));

4. Add Remote App's styles.css in Shell's index.html to ensure remote's styles are reflecting when hosted on Shell app
  <link rel="stylesheet" href="http://localhost:5001/styles.css" />
  <link rel="stylesheet" href="http://localhost:5002/styles.css" />

5. Configure route in Shell's app.routes.ts - this loads the exposed Components from the remote app

export const routes: Routes = [
    {
        path: 'mfe1',
        loadComponent: () => loadRemoteModule('mfe1', './Component').then((m) => m.AppComponent),
    },
    {
        path: 'mfe2',
        loadComponent: () => loadRemoteModule('mfe2', './Component').then((m) => m.AppComponent),
    },
];



# Setting up UI Component Libraries

## Shell & MFE2 App - Primeng
1. Install the packages
npm i primeng@^17.18.7
2. Configure angular.json - include below in esbuild.options.styles

"node_modules/primeng/resources/themes/lara-light-blue/theme.css",
"node_modules/primeng/resources/primeng.min.css"

3. Configure styles.scss

@import "primeng/resources/themes/lara-light-blue/theme.css";
@import "primeng/resources/primeng.css";

4. Configure app.config.ts

Add below in providers array
provideAnimations()



## MFE1 App - Angular Material
npm i @angular/material@^17.3.10


# To expose different Components from Remote Apps

1. Configure below in tsconfig.app.json

  "include": [
    "src/**/*.d.ts",
    "src/**/*.ts"
  ],
  "exclude": [
    "src/**/*.spec.ts"
  ]





ng g c feature