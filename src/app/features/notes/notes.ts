import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Category, Note } from '../../core/models/model';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxSonnerToaster } from 'ngx-sonner';

@Component({
  selector: 'app-notes',
  imports: [DatePipe, CommonModule, FormsModule, NgxSonnerToaster],
  templateUrl: './notes.html',
  styleUrl: './notes.css',
})
export class Notes {
  @Input() notes: Note[] = [];
  @Input() viewMode: 'grid' | 'list' = 'grid';
  @Input() user: any;
  @Input() categories: Category[] = [];

  @Output() editNote = new EventEmitter<Note>();
  @Output() deleteNote = new EventEmitter<number>();
  @Output() openNote = new EventEmitter<Note>();

  getCategoryName(categoryId: number): string {
    const category = this.categories.find((c) => c.id === categoryId);
    return category?.name ?? 'Uncategorized';
  }
}
