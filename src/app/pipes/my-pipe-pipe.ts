import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
export interface refka{
name:string,
reff:string
}
@Pipe({
  name: 'myPipe',
  standalone: false,
})
export class MyPipePipe implements PipeTransform {
constructor(private sanitazer:DomSanitizer){}
  transform(HREF: refka, ): SafeHtml {
    const a=`<a href="${HREF.name}">${HREF.reff}</a>`
    return this.sanitazer.bypassSecurityTrustHtml(a);
  }

}
