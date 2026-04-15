import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Joke } from '../model/joke'


@Injectable({
  providedIn: 'root',
})
export class ApiServices {
  private baseUrl = 'https://api.monbackend.com';

  constructor(private http: HttpClient) {}

  private url = 'https://icanhazdadjoke.com/'

  getJoke(): Observable<Joke> {
    return this.http.get<Joke>(this.url, {
      headers: { Accept: 'application/json' }
    });
  }
}

