import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { ServicesComponent } from './components/services/services.component';
import { FooterComponent } from './components/footer/footer.component';
import { HowItWorksComponent } from './components/how-it-works/how-it-works.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AiBrandingComponent } from './components/ai-branding/ai-branding.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeaderComponent,
    HeroComponent,
    ServicesComponent,
    TestimonialsComponent,
    HowItWorksComponent,
    DashboardComponent,
    AiBrandingComponent,
    FooterComponent
  ]
})
export class AppComponent {}