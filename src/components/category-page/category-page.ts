import { Component, effect, inject, signal } from '@angular/core';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { PageCategoryInterface } from '../../service/category/category-interface';
import { CategoryService } from '../../service/category/category-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CategoryModal } from './category-modal/category-modal';
import { CategoryTable } from './category-table/category-table';
import { PaginationCommon } from '../../common/pagination-common/pagination-common';

@Component({
  selector: 'app-category-page',
  imports: [
    FormsModule,
    CommonModule,
    FontAwesomeModule,
    CategoryModal,
    CategoryTable,
    PaginationCommon,
  ],
  templateUrl: './category-page.html',
  styleUrl: './category-page.scss',
})
export class CategoryPage {
  pageSizeOptions = [5, 10, 20, 30];
  faSearch = faSearch;

  totalPages = signal(0);
  totalElements = signal(0);

  // signals
  pageCurrent = signal(1);
  pageSize = signal(5);
  searchKey = signal('');
  tableCategory = signal<PageCategoryInterface | null>(null);

  modalStatus = signal<'ADD' | 'EDIT'>('ADD');
  categoryCode = signal<string | null>(null);

  private categoryService = inject(CategoryService);

  constructor() {
    effect(() => {
      this.fetchCategories(this.pageCurrent(), this.pageSize(), this.searchKey());
    });
  }

  onSearchChange(value: string) {
    this.searchKey.set(value);
    this.pageCurrent.set(1);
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
    this.fetchCategories(this.pageCurrent(), this.pageSize(), this.searchKey());
  }

  public fetchCategories(
    page: number,
    size: number,
    searchKey: string,
    lastPage?: 'DELETE' | 'ADD',
  ) {
    this.categoryService.getCategoryPage(page - 1, size, searchKey).subscribe({
      next: (res) => {
        if (lastPage == 'ADD') {
          this.changePage(res.totalPages);
        } else if (lastPage == 'DELETE') {
          if (this.totalPages() > res.totalPages) {
            this.changePage(res.totalPages != 0 ? res.totalPages : 1);
          }
        }

        this.tableCategory.set(res);
        this.totalPages.set(res.totalPages);
        this.totalElements.set(res.totalElements);
      },
      error: () => this.tableCategory.set(null),
    });
  }

  public onChildUpdate(status: 'DELETE' | 'ADD') {
    this.fetchCategories(this.pageCurrent(), this.pageSize(), this.searchKey(), status);
  }

  changePage(page: number) {
    this.pageCurrent.set(page);
    this.fetchCategories(page, this.pageSize(), this.searchKey());
  }
}
