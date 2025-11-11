import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { CategoryInterface } from '../../../service/category/category-interface';
import { CommonModule } from '@angular/common';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CategoryService } from '../../../service/category/category-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-category-table',
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './category-table.html',
  styleUrl: './category-table.scss',
})
export class CategoryTable {
  @Input() tableCategory: CategoryInterface[] = [];
  @Input() pageCurrent: number = 1;
  @Input() pageSize = 5;
  @Output() update = new EventEmitter<void>();
  faTrash = faTrash;

  categoryService = inject(CategoryService);
  col_center: string = 'text-center align-middle';

  onDelete(code: string): void {
    Swal.fire({
      title: 'Do you want to delete ' + code + '?',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.categoryService.deleteCategoryByCode(code).subscribe({
          next: (res) => {
            this.update.emit();
            Swal.fire({
              icon: 'success',
              title: res,
              showConfirmButton: false,
              timer: 1500,
            });
          },
          error: (err) => {
            console.error(err);
            Swal.fire({
              icon: 'error',
              title: 'delete code: ' + code,
              showConfirmButton: false,
              timer: 1500,
            });
          },
        });
      }
    });
  }

  // end
}
