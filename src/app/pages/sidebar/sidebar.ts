import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { Category, UserProfile } from '../../core/models/model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../core/services/category.service';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, FormsModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
})
export class Sidebar {
  user: UserProfile | null = null;
  @Input() categories: Category[] = [];
  @Input() selectedCategoryId: number | null = null;
  @Input() totalNotes: number = 0;
  @Output() createNewNote = new EventEmitter<void>();
  @Output() selectCategory = new EventEmitter<number | null>();

  constructor() {
    
  }

  isMobile(): boolean {
    return window.innerWidth < 768;
  }

  sidebarOpen(): boolean {
    return true;
  }
}
