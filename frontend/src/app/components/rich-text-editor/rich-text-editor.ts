import { ChangeDetectionStrategy, Component, computed, ElementRef, input, output, viewChild } from '@angular/core';
import { LucideBold, LucideItalic, LucideList, LucideQuote, LucideSend } from '@lucide/angular';
import { UiButtonComponent } from '../ui-button/ui-button';
import { cn } from '../../theme/cn';

@Component({
  selector: 'app-rich-text-editor',
  standalone: true,
  imports: [UiButtonComponent, LucideBold, LucideItalic, LucideList, LucideQuote, LucideSend],
  templateUrl: './rich-text-editor.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RichTextEditorComponent {
  readonly placeholder = input('No que voce esta trabalhando?');
  readonly disabled = input(false);
  readonly className = input('');
  readonly minHeight = input('140px');

  readonly contentChange = output<string>();
  readonly submitted = output<string>();

  readonly editorRef = viewChild<ElementRef<HTMLDivElement>>('editor');

  readonly wrapperClass = computed(() =>
    cn('surface-card border border-[var(--color-border)] bg-[var(--color-input)] p-3', this.className())
  );

  format(command: 'bold' | 'italic' | 'insertUnorderedList' | 'formatBlock'): void {
    if (this.disabled()) {
      return;
    }

    const editor = this.editorRef()?.nativeElement;
    if (!editor) {
      return;
    }

    editor.focus();

    if (command === 'formatBlock') {
      document.execCommand(command, false, 'blockquote');
    } else {
      document.execCommand(command);
    }

    this.emitContent();
  }

  submit(): void {
    if (this.disabled()) {
      return;
    }

    const content = this.currentContent();
    if (!content || content === '<br>') {
      return;
    }

    this.submitted.emit(content);
    const editor = this.editorRef()?.nativeElement;
    if (editor) {
      editor.innerHTML = '';
    }
    this.contentChange.emit('');
  }

  onInput(): void {
    this.emitContent();
  }

  private emitContent(): void {
    this.contentChange.emit(this.currentContent());
  }

  private currentContent(): string {
    return this.editorRef()?.nativeElement.innerHTML.trim() ?? '';
  }
}
