import { ChangeDetectionStrategy, Component, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnDestroy {
  readonly caseReference = signal('');
  readonly slideName = signal<string | null>(null);
  readonly slidePreviewUrl = signal<string | null>(null);
  readonly fileError = signal('');
  readonly modelMessage = signal('');
  readonly isDragging = signal(false);

  private readonly maxFileSize = 25 * 1024 * 1024;
  private currentObjectUrl: string | null = null;

  ngOnDestroy(): void {
    this.revokePreviewUrl();
  }

  onCaseReferenceInput(event: Event): void {
    const input = event.currentTarget;
    if (input instanceof HTMLInputElement) {
      this.caseReference.set(input.value);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.currentTarget;
    if (!(input instanceof HTMLInputElement)) return;

    this.loadSlide(input.files?.item(0) ?? null);
    input.value = '';
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(true);
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(false);
    this.loadSlide(event.dataTransfer?.files.item(0) ?? null);
  }

  removeSlide(input: HTMLInputElement): void {
    this.revokePreviewUrl();
    this.slideName.set(null);
    this.fileError.set('');
    this.modelMessage.set('');
    input.value = '';
  }

  checkModelConnection(): void {
    this.modelMessage.set(
      'AI review is unavailable. No pathology model is connected to this prototype, so no findings or diagnosis can be generated.',
    );
  }

  private loadSlide(file: File | null): void {
    this.fileError.set('');
    this.modelMessage.set('');
    if (!file) return;

    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!['png', 'jpg', 'jpeg', 'webp'].includes(extension ?? '')) {
      this.fileError.set('Choose a PNG, JPG, or WebP image. Whole-slide formats are not supported in this prototype.');
      return;
    }

    if (file.size > this.maxFileSize) {
      this.fileError.set('This image is larger than 25 MB. Choose a smaller image to continue.');
      return;
    }

    this.revokePreviewUrl();
    this.currentObjectUrl = URL.createObjectURL(file);
    this.slidePreviewUrl.set(this.currentObjectUrl);
    this.slideName.set(file.name);
  }

  private revokePreviewUrl(): void {
    if (this.currentObjectUrl) {
      URL.revokeObjectURL(this.currentObjectUrl);
      this.currentObjectUrl = null;
    }
    this.slidePreviewUrl.set(null);
  }
}
