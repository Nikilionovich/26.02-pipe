import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// пока не нужен, но вы уже догадываетесь, надеюсь,
// что будем его использовать для добавления маршрутизации
// внутри нашего angular-приложения :)
const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
