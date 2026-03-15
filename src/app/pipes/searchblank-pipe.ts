import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'searchblank',
  standalone: false,
})
export class SearchblankPipe implements PipeTransform {
constructor(private sanitazer:DomSanitizer){}
  transform(arstr:Array<string>,searchpromt:string ,sortornot:boolean=false): SafeHtml {
    if (sortornot) {
     arstr=arstr.sort();
    }
    let html:string="";
    for (const el of arstr) {
    if (el.includes(searchpromt)) {
      html+=`<span class="highlight">${el}</span><br>`
    }
    else{
html+=`<span>${el}</span><br>`
    }
    }
    return this.sanitazer.bypassSecurityTrustHtml(html)
  }
}
