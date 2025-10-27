import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router'; // <-- เพิ่ม withHashLocation
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { App } from './app/app';
import { routes } from './app/app.routes';

bootstrapApplication(App, {
  providers: [
    provideRouter(routes, withHashLocation()), // <-- ใช้ Hash Routing
    importProvidersFrom(HttpClientModule),
  ],
}).catch((err) => console.error(err));
