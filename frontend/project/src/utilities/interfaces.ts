export interface UserType {
  id: number;
  firebaseUid: string;
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BookType {
  id: number;
  title: string;
  author: string;
  description: string;
  imgs: string[];
  userId: null | string;
}

export interface LoanType {
  id: number;
  bookId: number;
  userId: string;
  loanDate: string;
  dueDate: string;
  returnedAt: string | null;
  status: "active" | "returned";
  createdAt: string;
  updatedAt: string;
  book?: BookType;
  user?: UserType;
}