export interface Category {
  id: number;
  name: string;
  userId: number;
  createdOn: Date;
}

export interface CreateCategoryDto {
  name: string;
}

export interface UpdateCategoryDto {
  name: string;
}

export interface Note {
  id: number;
  title: string;
  content?: string;
  categoryId: number;
  userId?: number;
  createdOn: Date;
  updatedOn?: Date;
}

export interface CreateNoteDto {
  title: string;
  content?: string;
  categoryId: number;
}

export interface UpdateNoteDto {
  title: string;
  content?: string;
  categoryId: number;
}

export interface UserProfile {
  userId: number;
  displayName: string;
  firstName: string;
  lastName: string;
  email: string;
  profileImageUrl?: string;
  createdOn: Date;
  adObjId?: string;
}