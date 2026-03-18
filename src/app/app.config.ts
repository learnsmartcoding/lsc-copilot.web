import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { NgxSpinnerModule } from 'ngx-spinner';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { httpErrorInterceptor } from './core/interceptors/http-error.service';
import { spinnerInterceptor } from './core/services/spinner-interceptor';
import { userIdInterceptor } from './core/interceptors/userid.interceptor';




export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([
        userIdInterceptor,
        spinnerInterceptor, 
        httpErrorInterceptor
      ])),        
  
    // Keep legacy modules here if they don't have a 'provide' function yet
    importProvidersFrom(
      NgxSpinnerModule.forRoot({ type: 'ball-scale-multiple' })
    ),
  ],
};