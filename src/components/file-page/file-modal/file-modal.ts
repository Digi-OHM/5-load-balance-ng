import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FileService } from '../../../service/file/file-service';
import {
  FormControl,
  FormGroup,
  FormsModule,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-file-modal',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './file-modal.html',
  styleUrl: './file-modal.scss',
})
export class FileModal {
  @Input() modalStatus: 'ADD' | 'EDIT' = 'ADD';
  @Input() fileCode: string | null = null;
  @Output() saved = new EventEmitter<void>();

  fileService = inject(FileService);

  fileForm = new FormGroup({
    id: new FormControl<number | null>(null),
    fileCode: new FormControl(null),
  });

  selectedFile: File | null = null;

  onFileSelected(event: any) {
    const file = event.target.files[0];
    this.selectedFile = file;
  }

  onSave() {
    if (!this.selectedFile) {
      alert('Please select a file before upload!');
      return;
    }

    this.fileService.uploadFile(this.selectedFile).subscribe({
      next: (res) => {
        console.log('✅ Upload File successfully:', res);

        const closeBtn = document.getElementById('closeButtonFileModal') as HTMLButtonElement;
        closeBtn?.click();

        this.fileForm.reset();
        this.selectedFile = null;

        const fileInput = document.querySelector<HTMLInputElement>('#filemodal input[type="file"]');
        if (fileInput) fileInput.value = '';

        this.saved.emit();
      },
      error: (err) => {
        console.error('❌ Failed to Upload', err);
      },
    });
  }
}
