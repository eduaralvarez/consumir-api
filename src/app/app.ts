import { Component, OnInit } from '@angular/core';
import { CharacterService } from './services/character';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {

  character: any;

  constructor(private characterService: CharacterService) {}

  ngOnInit(): void {
    this.characterService.getCharacter().subscribe(data => {
      this.character = data;
    });
  }
}