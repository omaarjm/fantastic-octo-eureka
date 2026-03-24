import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage],
  host: {
    '(window:scroll)': 'onWindowScroll()',
  },
})
export class HeaderComponent {
  isMenuOpen = signal(false);
  isScrolled = signal(false);

  navLinks = [
    { name: 'الرئيسية', href: '#' },
    { name: 'خدماتنا', href: '#services' },
    { name: 'آراء العملاء', href: '#testimonials' },
    { name: 'كيف نعمل', href: '#how-it-works' },
    { name: 'لوحة التحكم', href: '#dashboard' },
    { name: 'مولد الهوية المرئية', href: '#ai-branding' },
    { name: 'تواصل معنا', href: '#footer' }
  ];

  toggleMenu() {
    this.isMenuOpen.update(value => !value);
  }

  onWindowScroll(): void {
    const scrollOffset = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isScrolled.set(scrollOffset > 10);
  }
}