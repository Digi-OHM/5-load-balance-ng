export interface CategoryInterface {
  id: number;
  categoryCode: string;
  categoryName: string;
  createBy: string;
  createAt: string;
  updateAt: string;
  updateBy: string;
  isDelete: number;
}

export interface CategoryCreateInterface {
  id: number | null;
  categoryCode: string | null;
  categoryName: string | null;
}

export interface PageCategoryInterface {
  content: CategoryInterface[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    sort: {
      empty: boolean;
      sorted: boolean;
      unsorted: boolean;
    };
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  last: boolean;
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  first: boolean;
  numberOfElements: number;
  sort: {
    empty: boolean;
    sorted: boolean;
    unsorted: boolean;
  };
  empty: boolean;
}
