// src/app/services/get-all-sea-farers.service.ts
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse } from '../model/iapi';

@Injectable({ providedIn: 'root' })
export class GetAllSeaFarersService {
  // NEW BASE:
  private readonly base = 'https://test.erppluscloud.com:4338/api/MarineServices';

  constructor(private http: HttpClient) {}

  private headers(): HttpHeaders {
    const token =
      (localStorage.getItem('access_token') ??
       localStorage.getItem('token') ??
       '').trim();

    let headers = new HttpHeaders({ Accept: 'application/json' });

    if (token) {
      const auth = token.toLowerCase().startsWith('bearer ')
        ? token
        : `Bearer ${token}`;
      headers = headers.set('Authorization', auth);
    }

    return headers;
  }

  getAll(): Observable<ApiResponse> {
    // Use &InCT — if your API strictly needs '=true', change to `&InCT=true`
    const url = `${this.base}/GetAllSeafarers?Direction=ltr&InCT`;
    return this.http.get<ApiResponse>(url, { headers: this.headers() });
  }
}
