export interface NewUser {
  id?: number | string;
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  password?: string;
}

export type BookRow = {
  id: number;
  title: string;
  author: string;
  category: string;
  description?: string | null;
  imgs?: string[];
  createdAt: Date | string;
  updatedAt?: Date | string;
};

export interface ReturnedBookDatabaseType {
  id: number;
  bookId: number;
  userId: string | null;
  username: string;
  firstname: string;
  lastname: string;
  loanDate: Date;
  dueDate: Date;
  returnedAt: Date;

  book: {
    id: number;
    title: string;
    author: string;
  } | null;
}

export type TestBook = {
  id: number;
  title: string;
  category: string;
  createdAt: string;
};