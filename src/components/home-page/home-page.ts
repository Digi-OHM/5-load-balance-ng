import { Component, inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../../service/auth/auth-service';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../service/category/category-service';

@Component({
  selector: 'app-home-page',
  imports: [FontAwesomeModule, CommonModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {}
