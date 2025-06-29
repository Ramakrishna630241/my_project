import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AllstudentsService {
  constructor(private _httpclint: HttpClient) {}

  getAllStudents(): Observable<any> {
    return this._httpclint.get(
      'https://62b9299dff109cd1dc8ca34f.mockapi.io/students'
    );
  }

  // pagenaction
  pagenaction(limite: any, page: any): Observable<any> {
    return this._httpclint.get(
      'https://62b9299dff109cd1dc8ca34f.mockapi.io/students?limit=' +
        limite +
        '&page=' +
        page
    );
  }
  // filtering student
  filterstudent(add: any): Observable<any> {
    return this._httpclint.get(
      'https://62b9299dff109cd1dc8ca34f.mockapi.io/students?filter=' + add
    );
  }
  // sorting student
  sortstudent(coloum: any, order: any): Observable<any> {
    return this._httpclint.get(
      'https://62b9299dff109cd1dc8ca34f.mockapi.io/students?sortBy=' +
        coloum +
        '&order=' +
        order
    );
  }

  // createall students send code api
  sendapi(data: any): Observable<any> {
    return this._httpclint.post(
      'https://62b9299dff109cd1dc8ca34f.mockapi.io/students',
      data
    );
  }
  // delate student
  deletestudent(id: number): Observable<any> {
    return this._httpclint.delete(
      'https://62b9299dff109cd1dc8ca34f.mockapi.io/students/' + id
    );
  }
  // view student
  getstudents(id: any): Observable<any> {
    return this._httpclint.get(
      'https://62b9299dff109cd1dc8ca34f.mockapi.io/students/' + id
    );
  }
  // update student
  updatestudent(id: any, data: any): Observable<any> {
    return this._httpclint.put(
      'https://62b9299dff109cd1dc8ca34f.mockapi.io/students/' + id,
      data
    );
  }
}
