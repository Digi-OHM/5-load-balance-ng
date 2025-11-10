import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FileService {
  private readonly API_AUTH = environment.apiUrl + '/api/file';
  http = inject(HttpClient);

  uploadFile(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(this.API_AUTH + '/upload', formData, { responseType: 'text' });
  }

  deleteFileByCode(code: string) {
    return this.http.delete(this.API_AUTH + '/delete/' + code, { responseType: 'text' });
  }

  getFilesPage(page: number = 0, size: number = 10, searchKey: string): Observable<any> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString());
    if (searchKey) {
      params = params.set('searchKey', searchKey);
    }
    return this.http.get<any>(this.API_AUTH + '/page', { params });
  }

  getFileByCode(fileCode: string): Observable<HttpResponse<Blob>> {
    return this.http.get(this.API_AUTH + '/open/' + fileCode, {
      observe: 'response',
      responseType: 'blob',
    });
  }
}
