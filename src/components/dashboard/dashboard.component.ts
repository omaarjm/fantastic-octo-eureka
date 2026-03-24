import { ChangeDetectionStrategy, Component, AfterViewInit, inject, signal, ElementRef, viewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GeminiService, QuoteResponse } from '../../services/gemini.service';

declare var Chart: any;

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements AfterViewInit {
  private fb = inject(FormBuilder);
  private geminiService = inject(GeminiService);

  // Chart
  chartCanvas = viewChild<ElementRef<HTMLCanvasElement>>('shipmentStatusChart');

  // Quote Form
  quoteForm: FormGroup;
  quoteLoading = signal(false);
  quoteError = signal<string | null>(null);
  quoteResult = signal<QuoteResponse | null>(null);
  
  kpis = [
    { icon: 'fa-shipping-fast', value: '82', label: 'شحنة قيد النقل', color: 'blue' },
    { icon: 'fa-check-circle', value: '125', label: 'تم تخليصها هذا الشهر', color: 'green' },
    { icon: 'fa-hourglass-half', value: '14', label: 'بانتظار المراجعة', color: 'yellow' },
    { icon: 'fa-exclamation-triangle', value: '3', label: 'تتطلب إجراء', color: 'red' },
  ].map(kpi => ({
    ...kpi,
    iconClass: `fas ${kpi.icon} text-3xl text-${kpi.color}-500 mb-2`
  }));

  recentShipments = [
    { id: 'AE-23451', origin: 'الصين', destination: 'القاهرة', status: 'في النقل البحري', statusColor: 'blue' },
    { id: 'AE-23449', origin: 'ألمانيا', destination: 'الاسكندرية', status: 'تم التخليص', statusColor: 'green' },
    { id: 'AE-23448', origin: 'تركيا', destination: 'القاهرة', status: 'بانتظار المستندات', statusColor: 'yellow' },
    { id: 'AE-23445', origin: 'الولايات المتحدة', destination: 'بورسعيد', status: 'تم التخليص', statusColor: 'green' },
  ].map(shipment => ({
    ...shipment,
    statusClass: `px-2 py-1 text-xs font-medium rounded-full bg-${shipment.statusColor}-100 text-${shipment.statusColor}-800`
  }));

  constructor() {
    this.quoteForm = this.fb.group({
      prompt: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  ngAfterViewInit(): void {
    this.renderChart();
  }

  async onQuoteSubmit() {
    if (this.quoteForm.invalid) {
      this.quoteForm.markAllAsTouched();
      return;
    }

    this.quoteLoading.set(true);
    this.quoteError.set(null);
    this.quoteResult.set(null);

    try {
      const prompt = this.quoteForm.value.prompt;
      const result = await this.geminiService.getQuickQuote(prompt);
      this.quoteResult.set(result);
    } catch (e: any) {
      this.quoteError.set(e.message || 'An unexpected error occurred.');
    } finally {
      this.quoteLoading.set(false);
    }
  }

  private renderChart(): void {
    const canvas = this.chartCanvas()?.nativeElement;
    if (!canvas) {
      console.error('Chart canvas not found');
      return;
    }
    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['قيد النقل', 'تم التخليص', 'بانتظار المراجعة', 'تتطلب إجراء'],
        datasets: [{
          data: [82, 125, 14, 3],
          backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
          borderColor: '#F0F4F8',
          borderWidth: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            position: 'right',
            labels: {
              boxWidth: 20,
              padding: 20,
              font: {
                family: "'Cairo', sans-serif",
                size: 14,
              }
            }
          }
        }
      }
    });
  }
}