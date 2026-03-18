import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { NgxSpinner, NgxSpinnerComponent, NgxSpinnerModule } from 'ngx-spinner';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [ CommonModule, FormsModule, RouterOutlet, Footer, NgxSpinnerModule, Header],
  styleUrls: ['./app.css']
})
export class App implements OnInit {
 isIframe = false;
  ngOnInit(): void {
    
  }
  
}