import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Holidays {
  private baseUrl = 'http://localhost:8080/holidays';

  constructor(private http: HttpClient) {}

  getAllHolidays(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl + "/klm012345");
  }

  createHoliday(holiday: any) {
    return this.http.post<any>(this.baseUrl, holiday);
  }

  deleteHoliday(id: any) {
    console.log(this.baseUrl + "/" + id);
    return this.http.delete(this.baseUrl + "/" + id);
  }
}
