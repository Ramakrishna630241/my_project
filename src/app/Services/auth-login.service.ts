import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Login } from '../Modules/login';
import { Token } from '../Modules/token';

@Injectable({
  providedIn: 'root'
})
export class AuthLoginService {

  constructor(private _httpclint:HttpClient) { }

  dologin(logindata:Login):Observable<Token> {
    return this._httpclint.post<Token>(" https://login-1-nkji.onrender.com/login", logindata);

  }
}
