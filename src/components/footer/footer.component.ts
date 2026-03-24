import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { GeminiService } from '../../services/gemini.service';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, NgOptimizedImage],
})
export class FooterComponent {
  private fb = inject(FormBuilder);
  private geminiService = inject(GeminiService);

  contactForm: FormGroup;
  
  loading = signal(false);
  error = signal<string | null>(null);
  aiResponse = signal<string | null>(null);

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get name(): AbstractControl | null { return this.contactForm.get('name'); }
  get email(): AbstractControl | null { return this.contactForm.get('email'); }
  get message(): AbstractControl | null { return this.contactForm.get('message'); }

  async onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set(null);
    this.aiResponse.set(null);

    try {
      const message = this.contactForm.value.message;
      const reply = await this.geminiService.getSmartReply(message);
      this.aiResponse.set(reply);
      // In a real app, you would now submit the form data to your backend.
      // this.contactForm.reset();
    } catch (e: any) {
      this.error.set(e.message || 'An unexpected error occurred.');
    } finally {
      this.loading.set(false);
    }
  }
}