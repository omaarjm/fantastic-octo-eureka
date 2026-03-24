import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GeminiService } from '../../services/gemini.service';

@Component({
  selector: 'app-ai-branding',
  templateUrl: './ai-branding.component.html',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiBrandingComponent {
  private fb = inject(FormBuilder);
  private geminiService = inject(GeminiService);

  brandingForm: FormGroup;
  loading = signal(false);
  error = signal<string | null>(null);
  generatedImage = signal<string | null>(null);

  styles = ['Modern', 'Minimalist', 'Corporate', 'Elegant', 'Bold'];

  constructor() {
    this.brandingForm = this.fb.group({
      type: ['Logo', Validators.required],
      companyName: ['', [Validators.required, Validators.minLength(3)]],
      industry: ['', [Validators.required, Validators.minLength(3)]],
      style: [this.styles[0], Validators.required],
    });
  }

  async onSubmit() {
    if (this.brandingForm.invalid) {
      this.brandingForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set(null);
    this.generatedImage.set(null);

    try {
      const { type, companyName, industry, style } = this.brandingForm.value;
      const imageBytes = await this.geminiService.generateBrandingAsset(type, companyName, industry, style);
      this.generatedImage.set(`data:image/jpeg;base64,${imageBytes}`);
    } catch (e: any) {
      this.error.set(e.message || 'An unexpected error occurred while generating the image.');
    } finally {
      this.loading.set(false);
    }
  }

  downloadImage(): void {
    const imageUrl = this.generatedImage();
    if (!imageUrl) return;

    const link = document.createElement('a');
    link.href = imageUrl;
    const type = this.brandingForm.value.type.toLowerCase();
    const name = this.brandingForm.value.companyName.replace(/\s+/g, '_').toLowerCase();
    link.download = `${name}_${type}.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}