import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'skidka',
  standalone: false,
})
export class SkidkaPipe implements PipeTransform {
  constructor(private sanitazer:DomSanitizer){}
  transform(value: number, skidka: number): SafeHtml {
  if (skidka>0) {
  
    return this.sanitazer.bypassSecurityTrustHtml(`<span style="color: red;">${skidka}% ${value*skidka/100} <s>${value}</s></span>`)
  }
  else {
    return this.sanitazer.bypassSecurityTrustHtml(`<span>${skidka}%  ${value}byn</span>`)}
  }

}
