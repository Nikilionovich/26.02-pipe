import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'slicer',
  standalone: false,
})
export class SlicerPipe implements PipeTransform {
constructor( private sanitazer:DomSanitizer){}
  transform(str: string, start2: number ,seredina:boolean=false): SafeHtml {
    if (seredina) {
      let strtemp=str.slice(0,Math.round(str.length/2)+1);
strtemp+=str.slice(Math.round(str.length/2),Math.round(str.length/2)+start2)
strtemp=strtemp.replace(strtemp[Math.round(str.length/2)],"...")
      return this.sanitazer.bypassSecurityTrustHtml(`<div>${strtemp}</div>`)
    }
    else {str=str.slice(0,start2);
return this.sanitazer.bypassSecurityTrustHtml(`<div>${str}...</div>`)}
    
  }

}
