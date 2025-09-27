import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { LoginService } from './srvices/login-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  constructor(private loginService:LoginService){

  }

  toggleLogin(){
    this.loginService.toggleLogin()
  }

  isLoggedIn(){
    return this.loginService.isAuthenticated()
  }

}
