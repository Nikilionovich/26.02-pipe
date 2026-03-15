import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'timelatest',
  standalone: false,
})
export class TimelatestPipe implements PipeTransform {
  constructor(private sanitazer: DomSanitizer) {}
  transform(value1: string): SafeHtml {
    let value: Date = new Date(value1);
    let datapro: Date = new Date();
    let result1 = value.getTime();
    let result2 = datapro.getTime();
    let razmicca = Math.floor((result2 - result1) / 1000);
    if (razmicca < 60) {
      return this.sanitazer.bypassSecurityTrustHtml(`<span>только что</span>`);
    }
    if (razmicca <= 3600) {
      return this.sanitazer.bypassSecurityTrustHtml(`<span>${Math.floor(razmicca / 60)} мин. назад</span>`);
    }
    if (razmicca <= 60 * 60 * 24) {
      return this.sanitazer.bypassSecurityTrustHtml(`<span>${Math.floor(razmicca / 3600)} час. назад</span>`);
    } else {
      return this.sanitazer.bypassSecurityTrustHtml(`<span>${Math.floor(razmicca / 3600 / 24)} дней. назад</span>`);
    }
  }
}