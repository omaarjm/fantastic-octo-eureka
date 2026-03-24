import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-how-it-works',
  templateUrl: './how-it-works.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage],
})
export class HowItWorksComponent {
  steps = [
    {
      title: 'تعبئة بيانات الشحنة',
      description: 'ابدأ بإدخال معلومات شحنتك الأولية للحصول على عرض سعر مبدئي.',
      image: 'https://i.imgur.com/3aG4L0c.png'
    },
    {
      title: 'تحديد السعر المناسب',
      description: 'يقوم فريقنا بتحليل البيانات وتقديم أفضل عرض سعر تنافسي.',
      image: 'https://i.imgur.com/M6a3n1z.png'
    },
    {
      title: 'متابعة حية ومباشرة',
      description: 'تابع حالة شحنتك خطوة بخطوة من خلال بوابتنا الإلكترونية.',
      image: 'https://i.imgur.com/mZf7Jt8.png'
    },
  ];
}