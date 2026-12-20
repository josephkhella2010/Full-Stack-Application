import type { Dispatch, SetStateAction } from "react";
import type { RootState } from "../store/store";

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
  category?: string;
  imgs: string[];
  userId: null | string;
  createdAt: string;
  updatedAt: string;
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

export interface NavBarProps {
  isLoggedIn: boolean;
  userStoraged: RootState["userSlice"]["userStore"]["userStoraged"];
  initials: string;
  error: string | null;
  isLoading: boolean;
  dropdownOpen: boolean;
  setDropdownOpen: Dispatch<SetStateAction<boolean>>;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: Dispatch<SetStateAction<boolean>>;
  navigateUrl: (route: string) => void;
  handleLogout: () => void;
  handleDeleteAccount: () => void;
  handleGoogleLogin: () => void;
  handleUserInfo: () => void;
  handleUpdateAccount: () => void;
}
export interface ReturnedBookType {
  returnedBookId: number;
  book: {
    id: number;
    title: string;
    author: string;
  } | null;
  username: string;
  person: string;
  borrowedAt: string;
  dueDate: string;
  returnedAt: string;
}

export interface GetAllReturnedBooksResponse {
  success: boolean;
  count: number;
  returnedBooks: ReturnedBookType[];
}

export interface PaginationType {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  limit: number;
  itemsOnPage: number;
  filteredItemsOnPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  nextPage: number | null;
  previousPage: number | null;
}

export type MockReturnedBook = {
  returnedBookId: number;
  person: string;
  borrowedAt: string;
  dueDate: string;
  returnedAt: string;
  book: {
    id: number;
    title: string;
    author: string;
  } | null;
};
