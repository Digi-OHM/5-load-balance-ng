import { CommonModule } from '@angular/common';
import { Component, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { PaginationCommon } from '../../common/pagination-common/pagination-common';
import { FileService } from '../../service/file/file-service';
import { I_PageFiles } from '../../service/file/file-interface';
import { FileTable } from './file-table/file-table';
import { FileModal } from './file-modal/file-modal';

@Component({
  selector: 'app-file-page',
  imports: [CommonModule, FormsModule, FontAwesomeModule, PaginationCommon, FileTable, FileModal],
  templateUrl: './file-page.html',
  styleUrl: './file-page.scss',
})
export class FilePage {
  pageSizeOptions = [5, 10, 20, 30];
  faSearch = faSearch;

  totalPages = signal(0);
  totalElements = signal(0);

  // signals
  pageCurrent = signal(1);
  pageSize = signal(5);
  searchKey = signal('');

  tableFiles = signal<I_PageFiles | null>(null);
  modalStatus = signal<'ADD' | 'EDIT'>('ADD');
  fileCode = signal<string | null>(null);

  fileService = inject(FileService);

  constructor() {
    effect(() => {
      this.fetchFiles(this.pageCurrent(), this.pageSize(), this.searchKey());
    });
  }

  onSearchChange(value: string) {
    this.searchKey.set(value);
    this.pageCurrent.set(1);
  }

  changePage(page: number) {
    this.pageCurrent.set(page);
    this.fetchFiles(page, this.pageSize(), this.searchKey());
  }

  onPageSizeChange(newSize: number) {
    const oldSize = this.pageSize();
    const currentPage = this.pageCurrent();

    if (newSize > currentPage) {
      let newPage = currentPage; // default: keep same page

      if (newSize < oldSize) {
        const offset = (currentPage - 1) * oldSize;
        newPage = Math.ceil(offset / newSize) + 1;

        // don't go backwards
        if (newPage < currentPage) {
          newPage = currentPage;
        }
      }

      // calculate max page index (1-based)
      const total = this.totalElements();
      const maxPage = Math.max(1, Math.ceil(total / newSize));

      if (newPage > maxPage) {
        newPage = maxPage;
      }

      this.pageCurrent.set(newPage);
    }
    this.pageSize.set(newSize);
    this.fetchFiles(this.pageCurrent(), this.pageSize(), this.searchKey());
  }

  fetchFiles(page: number, size: number, searchKey: string, lastPage?: 'DELETE' | 'ADD') {
    this.fileService.getFilesPage(page - 1, size, searchKey).subscribe({
      next: (res) => {
        if (lastPage == 'ADD') {
          this.changePage(res.totalPages);
        } else if (lastPage == 'DELETE') {
          if (this.totalPages() > res.totalPages) {
            this.changePage(res.totalPages != 0 ? res.totalPages : 1);
          }
        }

        this.tableFiles.set(res);
        this.totalPages.set(res.totalPages);
        this.totalElements.set(res.totalElements);
      },
      error: (err) => {
        this.tableFiles.set(null);
      },
    });
  }

  public onChildUpdate(status: 'DELETE' | 'ADD') {
    this.fetchFiles(this.pageCurrent(), this.pageSize(), this.searchKey(), status);
  }
}
