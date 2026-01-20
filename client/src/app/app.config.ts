import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';
import { lastValueFrom } from 'rxjs';
import { InitService } from '../core/services/init-service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes,withViewTransitions()),
    provideAppInitializer(async () => {
      const initService = inject(InitService);

      // OPTIONAL: splash delay (UX only)
      await new Promise(resolve => setTimeout(resolve, 500));

      try {
        // REAL initialization (important)
        await lastValueFrom(initService.init());
      } finally {
        const splash = document.getElementById('initial-splash');
        splash?.remove();
      }
    })
  ]
};
