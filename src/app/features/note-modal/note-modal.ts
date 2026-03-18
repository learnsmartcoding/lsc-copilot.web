import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges,  inject } from '@angular/core';
import { Note, Category } from '../../core/models/model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxSonnerToaster, toast } from 'ngx-sonner';

@Component({
  selector: 'app-note-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, NgxSonnerToaster],
  templateUrl: './note-modal.html',
  styleUrl: './note-modal.css',
})
export class NoteModal implements OnChanges {
  @Input() isOpen = false;
  @Input() note: Note | null = null;
  @Input() categories: Category[] = [];

  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Note>();
  
  protected readonly toast = toast;

  // Default clean state
  noteData: Note = this.getEmptyNote();

  ngOnChanges(changes: SimpleChanges) {
    // Reset data when 'note' changes OR when the modal is opened
    if (changes['note'] || (changes['isOpen'] && this.isOpen)) {
      if (this.note) {
        // CLONE: Copy data to avoid mutating parent directly
        this.noteData = {
          ...this.note,
          // FIX: If categoryId is null/undefined from DB, default to 0 so the dropdown works
          categoryId: this.note.categoryId || 0,
        };
      } else {
        // RESET: No note passed? Use empty defaults.
        this.noteData = this.getEmptyNote();
      }
    }
  }

  saveNote() {
    // Basic Validation: Don't save if title is empty
    if (!this.noteData.title.trim()) {
      this.toast.error('Please enter a title');
      return;
    } else if (!this.noteData.content) {
      this.toast.error('Please enter a content');
      return;
    } else if (!this.noteData.categoryId || this.noteData.categoryId <= 0) {
      this.toast.error('Please select a category');
      return;
    }
    this.save.emit(this.noteData);
  }

  private getEmptyNote(): Note {
    return { id: 0, title: '', content: '', categoryId: 0, createdOn: new Date() };
  }
}
