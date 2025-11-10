export interface I_File {
  id: number;
  fileCode: string;
  fileName: string;
  filePath: string;
  fileSize: number;
  fileOn: string; // ex. local, uat, prod
  contentType: string;
  bucketName: string;
  uploadedAt: string;
  uploadedBy: string;
  isDelete: number;
}

export interface I_PageFiles {
  content: I_File[];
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
