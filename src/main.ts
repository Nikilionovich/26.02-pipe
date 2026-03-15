import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app-module';

// Сюда никогда не лазим :)
// Стартовое подключение модуля, в котором уже
// автоматически зашита точка старта рендера
// bootstrap: [App], — главный компонент app.ts
platformBrowser()
  .bootstrapModule(AppModule, {})
  .catch((err) => console.error(err))
