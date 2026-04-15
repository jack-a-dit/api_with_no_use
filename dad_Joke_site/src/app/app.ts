import { Component, OnInit, signal } from '@angular/core';
import { ApiServices } from './services/api';
import { Joke } from './model/joke';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{
  protected readonly title = signal('dad_Joke_site');
    currentJoke!: Joke;
  savedJokes: Joke[] = [];

  constructor(private jokeService: ApiServices) {}


  loadJoke() {
    this.jokeService.getJoke().subscribe(joke => {
      this.currentJoke = joke;
    });
  }
}
