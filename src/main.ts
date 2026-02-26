import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './components/app.config';
import { App } from './components/_app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
