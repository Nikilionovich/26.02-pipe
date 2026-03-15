import { Component, signal } from '@angular/core';
import { refka } from './pipes/my-pipe-pipe';
@Component({
  //наш тег, через который мы сможем вставить компонент
  selector: 'app-root',
  templateUrl: './app.html',
  
  standalone: false,
  //файл стиля
  styleUrl: './app.css',
})
export class App {
  protected text:refka={name:"aadsdw",reff:"awdasd"};
  protected rating:number=this.roundTo(this.getRandomInt(0,100));
  protected getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
protected roundTo(num: number, decimals: number = 0): number {
  const multiplier = Math.pow(10, decimals);
  return Math.round(num * multiplier) / multiplier;
}
}
