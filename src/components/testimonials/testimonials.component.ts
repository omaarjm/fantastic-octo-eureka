import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestimonialsComponent {
  testimonials = [
    {
      quote: 'خدمة سريعة وموثوقة! فريق المصري للجمارك سهل علينا عملية الاستيراد بشكل لا يصدق. احترافية عالية وأسعار تنافسية.',
      name: 'أحمد منصور',
      company: 'شركة النور للتجارة',
      rating: 5,
      stars: Array(5).fill(0)
    },
    {
      quote: 'لقد تعاملنا مع عدة شركات تخليص جمركي، ولكن المصري للجمارك هم الأفضل بلا منازع. متابعة مستمرة ودقة في المواعيد.',
      name: 'فاطمة الزهراء',
      company: 'مؤسسة الأمل للاستيراد',
      rating: 5,
      stars: Array(5).fill(0)
    },
    {
      quote: 'أنصح بشدة بالتعامل معهم. لديهم خبرة واسعة في التعامل مع الشحنات المعقدة ويوفرون حلولاً مبتكرة لأي تحديات قد تظهر.',
      name: 'خالد عبد العزيز',
      company: 'مصنع الشرق للمنسوجات',
      rating: 5,
      stars: Array(5).fill(0)
    }
  ];
}
