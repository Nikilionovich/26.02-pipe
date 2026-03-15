import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'starspop',
  standalone: false,
})
export class StarspopPipe implements PipeTransform {
  constructor(private sanitazer: DomSanitizer) {}
  transform(maxStars: number, sarka: number, color: string = 'white'): SafeHtml {
    let html: string = ``;
    let check = sarka - 1;
      for (let i = 0; i < Math.round(sarka)-1; i++) {
      html += `<img style="max-width: 6%;background-color:${color};" src="fullstars.png" >`;
    }
    if (Math.round(sarka)>sarka) {
      html += `<img style="max-width: 6%;background-color:${color};" src="halfstars.png" >`;
    } else  {
      html += `<img style="max-width: 6%;background-color:${color};" src="fullstars.png">`;
    }
    if (maxStars - Math.round(sarka) >= 0) {
      for (let i = 0; i < maxStars - Math.round(sarka); i++) {
        html += `<img style="max-width: 6%;background-color:${color};" src="emptystar.png" >`;
      }
    }
    return this.sanitazer.bypassSecurityTrustHtml(`<span>${html}</span>`);
  }
}
