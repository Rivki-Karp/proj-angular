import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  // מתודה גנרית ל-GET
  get<T>(path: string, params: any = {}): Observable<T> {
    let httpParams = new HttpParams();
  
  if (params) {
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null) {
        httpParams = httpParams.append(key, params[key].toString());
      }
    });
  }

  return this.http.get<T>(`${this.baseUrl}/${path}`, { params: httpParams })
    .pipe(catchError(this.formatErrors));
}

  // מתודה גנרית ל-POST
  post<T>(path: string, body: object = {}): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${path}`, body)
      .pipe(catchError(this.formatErrors));
  }

  // מתודה גנרית ל-PUT
  put<T>(path: string, body: object = {}): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}/${path}`, body)
      .pipe(catchError(this.formatErrors));
  }

  // מתודה גנרית ל-DELETE
  delete<T>(path: string): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}/${path}`)
      .pipe(catchError(this.formatErrors));
  }

  // טיפול מרכזי בשגיאות
  private formatErrors(error: HttpErrorResponse) {
    console.error('API Error:', error);
    // כאן אפשר להוסיף לוגיקה שתשלח הודעה לסטור או תציג Toast
    return throwError(() => error.error || { message: 'Unknown error occurred' });
  }
}
