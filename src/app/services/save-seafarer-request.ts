import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SaveSeafarerBody, SaveSeafarerResponse } from '../model/iapi';

@Injectable({ providedIn: 'root' })
export class SeafarersService {
  // NEW BASE URL
  private readonly base = 'https://test.erppluscloud.com:4338/api/MarineServices';

  constructor(private http: HttpClient) {}

  private buildHeaders(): HttpHeaders {
    const raw =
      (localStorage.getItem('access_token') ??
       localStorage.getItem('token') ??
       '').trim();

    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    });

    if (raw) {
      const auth = raw.toLowerCase().startsWith('bearer ') ? raw : `Bearer ${raw}`;
      headers = headers.set('Authorization', auth);
    } else {
      console.warn('SeafarersService: no access token found in localStorage.');
    }

    return headers;
  }

  /** POST: Save seafarer */
  saveSeafarer(body: SaveSeafarerBody): Observable<SaveSeafarerResponse> {
    // If your API strictly needs "=true", change to `?InCT=true`
    const url = `${this.base}/SaveSeafarer?InCT`;
    return this.http.post<SaveSeafarerResponse>(url, body, { headers: this.buildHeaders() });
  }
}
