import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private readonly API_AUTH = environment.apiUrl + '/api/category';
  http = inject(HttpClient);

  getCategoryPage(page: number = 0, size: number = 10, searchKey: string): Observable<any> {
    let params = new HttpParams().set('page', page.toString()).set('size', size.toString());
    if (searchKey) {
      params = params.set('searchKey', searchKey);
    }
    return this.http.get<any>(this.API_AUTH + '/page', { params });
  }
}
