import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { FormsModule } from '@angular/forms';
import { MyPipePipe } from './pipes/my-pipe-pipe';
import { RatingpipePipe } from './pipes/ratingpipe-pipe';
import { SkidkaPipe } from './pipes/skidka-pipe';
import { StarspopPipe } from './pipes/starspop-pipe';
import { SlicerPipe } from './pipes/slicer-pipe';
import { MaskforcardPipe } from './pipes/maskforcard-pipe';
import { SearchblankPipe } from './pipes/searchblank-pipe';
import { TimelatestPipe } from './pipes/timelatest-pipe';

@NgModule({
  declarations: [
    App,
    MyPipePipe,
    RatingpipePipe,
    SkidkaPipe,
    StarspopPipe,
    SlicerPipe,
    MaskforcardPipe,
    SearchblankPipe,
    TimelatestPipe
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }