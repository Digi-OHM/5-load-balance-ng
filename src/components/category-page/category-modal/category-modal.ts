import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../../../service/category/category-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category-modal',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './category-modal.html',
  styleUrl: './category-modal.scss',
})
export class CategoryModal {
  @Input() modalStatus: 'ADD' | 'EDIT' = 'ADD';
  @Input() categoryCode: string | null = null;
  @Output() saved = new EventEmitter<void>(); // <-- เพิ่มตรงนี้

  private categoryService = inject(CategoryService);
  saveSuccess = signal(false);
  saveError = signal<string | null>(null);

  categoryForm = new FormGroup({
    id: new FormControl<number | null>(null),
    categoryCode: new FormControl(null),
    categoryName: new FormControl<string | null>(null, Validators.required),
  });

  onSave() {
    if (!this.categoryForm.valid) return;

    const formValue = this.categoryForm.value;
    const payload = {
      id: formValue.id ?? null,
      categoryCode: formValue.categoryCode ?? null,
      categoryName: formValue.categoryName ?? null,
    };

    this.categoryService.createCategory(payload).subscribe({
      next: (res) => {
        this.saveSuccess.set(true);
        this.saveError.set(null);
        console.log('Category created successfully:', res);

        // ปิด modal
        const closeBtn = document.getElementById('closeButtonModal') as HTMLButtonElement;
        closeBtn?.click();

        // reset form
        this.categoryForm.reset();

        // แจ้ง parent ให้โหลดข้อมูลใหม่
        this.saved.emit();
      },
      error: (err) => {
        this.saveSuccess.set(false);
        this.saveError.set('Failed to create category');
        console.error('Failed to create category', err);
      },
    });
  }
}
