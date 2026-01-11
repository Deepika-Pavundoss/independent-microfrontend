const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({

  name: 'mfe2',

  exposes: {
    './ImageViewComponent': './src/app/image-view/image-view.component.ts',
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
    // Add further packages you don't need at runtime
    'primeng/chart',
    'primeng/resources/',
    'chart.js',
    'chart.js/auto',
    '@angular/cdk/drag-drop',
  ]

  // Please read our FAQ about sharing libs:
  // https://shorturl.at/jmzH0
  
});
