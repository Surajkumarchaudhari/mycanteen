import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser'; // BootstrapContext import kar
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

// context argument add kar
const bootstrap = (context: BootstrapContext) => bootstrapApplication(AppComponent, config, context);

export default bootstrap;