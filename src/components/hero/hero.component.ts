import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  stats = [
    { value: '+15', label: 'عاماً من الخبرة' },
    { value: '+5000', label: 'تخليص جمركي' },
    { value: '+5800', label: 'عميل سعيد' },
    { value: '+3000', label: 'شحنة شهرياً' },
    { value: '+20', label: 'اتفاقية دولية' },
    { value: '+30', label: 'خبير لوجستي' },
  ];
}