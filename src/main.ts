import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { hideBootLoader } from './app/shared/utils/boot-loader';

bootstrapApplication(AppComponent, appConfig).catch((err) => {
  console.error(err);
  hideBootLoader();
});
