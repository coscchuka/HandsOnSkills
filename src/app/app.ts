import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html', 
  styleUrls: ['./app.css'], 
})
export class App {
  
  clickCount = 0;
  buttonText = 'Click Me';
  message = 'Welcome to your first Angular app! Let\'s build something here.';

 
  handleClick() {
    this.clickCount++;
    this.buttonText = `Clicked ${this.clickCount} times!`;
    this.message = 'The button has been clicked. Angular updated the screen!';
    console.log('Button was clicked!');
  }
}