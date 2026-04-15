import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JokeModel } from '../model/joke'


@Injectable({
  providedIn: 'root',
})
export class ApiServices {
  private storageKey = 'jokes';

  constructor(private http: HttpClient) {}

  private url = 'https://icanhazdadjoke.com/'

  getJoke(): Observable<JokeModel> {
    return this.http.get<JokeModel>(this.url, {
      headers: { Accept: 'application/json' }
    });
  }

  saveJoke(joke: JokeModel) {
    const jokes = this.getSavedJokes();
    jokes.push(joke);
    localStorage.setItem(this.storageKey, JSON.stringify(jokes));
  }

  getSavedJokes(): JokeModel[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }
}

