import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UrlService {
  // private apiUrl = 'https://url-shortener-wows.onrender.com/api/UrlShortener/';
  private apiUrl = 'https://localhost:7029/api/UrlShortener/';

  constructor(private http: HttpClient) {}

  shortenUrl(longUrl: string) {
    return this.http.post<any>(`${this.apiUrl}shorten`, {url :longUrl} );
  }

  getOriginalUrl(code: string) {
    return this.http.get<any>(`${this.apiUrl}${code}`);
  }
}
