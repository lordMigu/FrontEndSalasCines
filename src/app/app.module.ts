import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module'; 
// Nota: Quitamos AuthModule de aquí porque lo cargamos con Lazy Loading en el routing

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    SharedModule // Shared se queda porque contiene Navbar/Footer que usa AppComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }