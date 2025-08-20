// src/app/services/seafarers.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SaveSeafarerBody, SaveSeafarerResponse } from '../../model/iapi';

@Injectable({ providedIn: 'root' })
export class SeafarersService {
  private readonly base = 'http://176.9.184.190/api/MarineServices';

  constructor(private http: HttpClient) {}

  // <-- service only builds the request and returns an Observable
  saveSeafarer(body: SaveSeafarerBody, token: string): Observable<SaveSeafarerResponse> {
    const url = `${this.base}/SaveSeafarer?InCT`;
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`
    });
    return this.http.post<SaveSeafarerResponse>(url, body, { headers });
  }
}

