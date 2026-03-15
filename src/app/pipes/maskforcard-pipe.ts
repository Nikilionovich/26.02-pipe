import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'maskforcard',
  standalone: false,
})
export class MaskforcardPipe implements PipeTransform {
  constructor(private sanitazer: DomSanitizer) {}
  transform(str: string, seeend: number, maska: string = '*', gdemaska: string = ''): SafeHtml {
    if (gdemaska == 'end') {
      let dulstr: string = '';
      dulstr = str.slice(0, seeend) + maska.repeat(str.length - seeend);
      let strtemp = '';
      for (let i = 0; i < dulstr.length; i++) {
        if (i % 4 == 0 && i != 0) {
          strtemp += ' ' + dulstr[i];
        } else strtemp += dulstr[i];
      }
      return this.sanitazer.bypassSecurityTrustHtml(`<div>${strtemp}</div>`);
    }
    if (gdemaska == 'mid') {
      let dulstr: string = '';
      dulstr =
        str.slice(0, Math.round(seeend/2)) + maska.repeat(str.length-seeend) + str.slice(-Math.round(seeend/2) );
      let strtemp = '';
      for (let i = 0; i < dulstr.length; i++) {
        if (i % 4 == 0 && i != 0) {
          strtemp += ' ' + dulstr[i];
        } else strtemp += dulstr[i];
      }
      return this.sanitazer.bypassSecurityTrustHtml(`<div>${strtemp}</div>`);
    } else {
      let dulstr: string = '';
      dulstr = maska.repeat(str.length - seeend) + str.slice(-seeend);
      let strtemp = '';
      for (let i = 0; i < dulstr.length; i++) {
        if (i % 4 == 0 && i != 0) {
          strtemp += ' ' + dulstr[i];
        } else strtemp += dulstr[i];
      }
      return this.sanitazer.bypassSecurityTrustHtml(`<div>${strtemp}</div>`);
    }
  }
}
