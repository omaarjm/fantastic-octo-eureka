import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ServicesComponent {
  services = [
    {
      icon: 'fas fa-box-open',
      title: 'تجهيز الشحنات',
      description: 'نجهز شحناتكم بأفضل المعايير لضمان سلامتها ووصولها.'
    },
    {
      icon: 'fas fa-gavel',
      title: 'التخليص المشروط',
      description: 'إجراءات تخليص مرنة تتوافق مع كافة أنواع البضائع المشروطة.'
    },
    {
      icon: 'fas fa-warehouse',
      title: 'مجمع التخزين',
      description: 'مستودعات آمنة ومجهزة لتخزين البضائع لفترات طويلة أو قصيرة.'
    },
    {
      icon: 'fas fa-truck-fast',
      title: 'توزيع الشحنات',
      description: 'شبكة توزيع واسعة تضمن وصول شحناتكم إلى وجهتها النهائية.'
    },
    {
      icon: 'fas fa-shield-halved',
      title: 'التأمين على الشحنة',
      description: 'نوفر تغطية تأمينية شاملة لحماية بضائعكم من أي مخاطر.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'المتابعة والتقارير',
      description: 'نظام تتبع متقدم وتقارير دورية لإطلاعكم على حالة الشحنة.'
    }
  ].map(service => ({
    ...service,
    iconClass: `${service.icon} text-4xl text-[#E4A81D]`
  }));
}