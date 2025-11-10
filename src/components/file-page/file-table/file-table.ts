import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTrash, faUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { I_File } from '../../../service/file/file-interface';
import Swal from 'sweetalert2';
import { FileService } from '../../../service/file/file-service';

@Component({
  selector: 'app-file-table',
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './file-table.html',
  styleUrl: './file-table.scss',
})
export class FileTable {
  @Input() tableFiles: I_File[] = [];
  @Input() pageCurrent: number = 1;
  @Input() pageSize = 5;
  @Output() update = new EventEmitter<void>();
  faTrash = faTrash;
  faUpRightFromSquare = faUpRightFromSquare;

  fileService = inject(FileService);
  col_center: string = 'text-center align-middle';

  onDelete(code: string): void {
    Swal.fire({
      title: 'Do you want to delete ' + code + '?',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.fileService.deleteFileByCode(code).subscribe({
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

  onOpen(code: string): void {
    this.fileService.getFileByCode(code).subscribe({
      next: (response) => {
        const blob = response.body;

        if (!blob) {
          Swal.fire({
            icon: 'error',
            title: 'File not found',
            showConfirmButton: false,
            timer: 1500,
          });
          return;
        }

        const contentDisposition = response.headers.get('Content-Disposition');
        let fileName = 'file';

        if (contentDisposition) {
          const match = contentDisposition.match(/filename\*?=['"]?(?:UTF-8'')?([^'";]+)/);
          if (match && match[1]) {
            fileName = decodeURIComponent(match[1]);
          }
        }

        const url = window.URL.createObjectURL(blob);
        window.open(url);
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Cannot open file: ' + code,
          showConfirmButton: false,
          timer: 1500,
        });
      },
    });
  }

  // end
}
