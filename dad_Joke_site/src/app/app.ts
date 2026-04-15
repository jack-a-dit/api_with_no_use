import { Component, OnInit, signal } from '@angular/core';
import { ApiServices } from './services/api';
import { JokeModel } from './model/joke';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('dad_Joke_site');
  currentJoke!: JokeModel;
  savedJokes: JokeModel[] = [];

  constructor(private jokeService: ApiServices, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.savedJokes = this.jokeService.getSavedJokes();
    this.loadJoke();
  }

  loadJoke() {
    this.jokeService.getJoke().subscribe(joke => {
      console.log("get this: " + joke.joke);
      this.currentJoke = { ...joke };
      this.currentJoke = { ...this.currentJoke };
      this.cdr.detectChanges();
    });
  }

  likeJoke() {
  if (this.currentJoke) {
    this.jokeService.saveJoke(this.currentJoke);
    this.savedJokes = this.jokeService.getSavedJokes();
    this.loadJoke();
  }
}

dislikeJoke() {
  this.loadJoke();
}
}
