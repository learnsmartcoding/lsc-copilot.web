import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { Category, Note } from '../../core/models/model';
import { Notes } from '../../features/notes/notes';
import { NoteModal } from '../../features/note-modal/note-modal';
import { Sidebar } from '../sidebar/sidebar';
import { CategoryService } from '../../core/services/category.service';
import { NoteService } from '../../core/services/note.service';

@Component({
  selector: 'app-home',
  imports: [Notes, NoteModal, Sidebar],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  // 1. SERVICES
  private categoryService = inject(CategoryService);
  private notesService = inject(NoteService);

  // 2. STATE (Signals automatically trigger UI updates)
  categories = signal<Category[]>([]);
  notes = signal<Note[]>([]);
  
  selectedCategoryId = signal<number | null>(null);
  searchQuery = signal('');
  viewMode: 'grid' | 'list' = 'grid';
  
  // Modal State (Simple boolean is fine here)
  isModalOpen = false;
  selectedNote: Note | null = null;

  // 3. COMPUTED (Replaces filteredNotes() function)
  // This automatically updates whenever notes, categoryId, or query changes.
  filteredNotes = computed(() => {
    let filtered = this.notes();
    const catId = this.selectedCategoryId();
    const query = this.searchQuery().toLowerCase();

    if (catId !== null) {
      filtered = filtered.filter((n) => n.categoryId === catId);
    }
    if (query) {
      filtered = filtered.filter((n) =>
        n.title.toLowerCase().includes(query)
      );
    }
    return filtered;
  });

  ngOnInit(): void {
    // 4. LOAD DATA
    // When data arrives, .set() triggers the view update immediately
    this.categoryService.getAll().subscribe((cats) => {
      this.categories.set(cats);
    });

    this.notesService.getByUser(1).subscribe((userNotes) => {
      this.notes.set(userNotes);
    });
  }

  // --- ACTIONS ---

  onCategorySelect(categoryId: number | null) {
    this.selectedCategoryId.set(categoryId);
  }

  toggleView(mode: 'grid' | 'list') {
    this.viewMode = mode;
  }

  // --- MODAL LOGIC ---

  openNoteModal(note?: Note) {
    if (note) {
      this.selectedNote = { ...note };
    } else {
      this.selectedNote = {
        id: 0,
        title: '',
        content: '',
        categoryId: this.selectedCategoryId() || 0, // Read signal value
        createdOn: new Date(),
      };
    }
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedNote = null;
  }

  saveNote(note: Note) {
    const isNew = !note.id || note.id === 0;
    const request$ = isNew 
      ? this.notesService.create(note) 
      : this.notesService.update(note.id, note);

    request$.subscribe({
      next: (result) => {
        if (isNew) {
          // Update Signal: Create new array reference
          this.notes.update(current => [...current, result as Note]);
        } else {
          // Update Signal: Map through array
          this.notes.update(current => 
            current.map(n => n.id === note.id ? note : n)
          );
        }
        this.closeModal(); // Close ONLY on success
      },
      error: (err) => console.error('Failed to save note:', err)
    });
  }

  deleteNote(noteId: number) {
    this.notesService.delete(noteId).subscribe({
      next: () => {
        // Update Signal: Filter array
        this.notes.update(current => current.filter(n => n.id !== noteId));
        this.closeModal();
      },
      error: (err) => console.error('Failed to delete note', err)
    });
  }

  // --- HELPERS ---

  user() {
    return {
      FirstName: 'John',
      DisplayName: 'John Doe',
      Email: 'john@example.com',
      ProfileImageUrl: '',
    };
  }
}