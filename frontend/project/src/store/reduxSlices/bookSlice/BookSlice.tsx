/* import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BookType } from "../../../utilities/interfaces";

interface InitialStateType {
  books: BookType[];
  bookById: BookType | null;
  userBooks: BookType[];
}

const initialState: InitialStateType = {
  books: [],
  bookById: null,
  userBooks: []
};

const bookSlice = createSlice({
  name: "bookSlice",
  initialState,

  reducers: {
    setBooks: (state, action: PayloadAction<BookType[]>) => {
      state.books = action.payload;
    },

    setBookById: (state, action: PayloadAction<BookType>) => {
      state.bookById = action.payload;
    },

    setBooksUser: (state, action: PayloadAction<BookType[]>) => {
      state.userBooks = action.payload;
    },

    setAddUserToBook: (state, action: PayloadAction<BookType>) => {
      const alreadyExists = state.userBooks.some(
        (book) => String(book.id) === String(action.payload.id)
      );

      if (!alreadyExists) {
        state.userBooks.push(action.payload);
      }
    },

    setDeleteUserToBook: (state, action: PayloadAction<string>) => {
      state.userBooks = state.userBooks.filter(
        (book) => String(book.id) !== String(action.payload)
      );
    },

    clearUserBooks: (state) => {
      state.userBooks = [];
    }
  }
});

export const {
  setBooks,
  setBookById,
  setBooksUser,
  setAddUserToBook,
  setDeleteUserToBook,
  clearUserBooks
} = bookSlice.actions;

export default bookSlice.reducer;
 */

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BookType, PaginationType } from "../../../utilities/interfaces";

// Pagination type

// Initial state type
interface InitialStateType {
  books: BookType[];
  bookById: BookType | null;
  userBooks: BookType[];
  pagination: PaginationType;
}

// Initial state
const initialState: InitialStateType = {
  books: [],
  bookById: null,
  userBooks: [],

  pagination: {
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    limit: 7,
    itemsOnPage: 0,
    filteredItemsOnPage: 0,
    hasNextPage: false,
    hasPreviousPage: false,
    nextPage: null,
    previousPage: null
  }
};

const bookSlice = createSlice({
  name: "bookSlice",
  initialState,

  reducers: {
    // Fetch all books (without pagination)
    setAllBooks: (state, action: PayloadAction<BookType[]>) => {
      state.books = action.payload;
    },

    // Fetch paginated books
    setBooks: (
      state,
      action: PayloadAction<{
        books: BookType[];
        pagination: PaginationType;
      }>
    ) => {
      state.books = action.payload.books;
      state.pagination = action.payload.pagination;
    },

    // Set one book by ID
    setBookById: (state, action: PayloadAction<BookType>) => {
      state.bookById = action.payload;
    },

    // Set books belonging to a user
    setBooksUser: (state, action: PayloadAction<BookType[]>) => {
      state.userBooks = action.payload;
    },

    // Add a book to user's books
    setAddUserToBook: (state, action: PayloadAction<BookType>) => {
      const alreadyExists = state.userBooks.some(
        (book) => String(book.id) === String(action.payload.id)
      );

      if (!alreadyExists) {
        state.userBooks.push(action.payload);
      }
    },

    // Delete a book from user's books
    setDeleteUserToBook: (state, action: PayloadAction<string>) => {
      state.userBooks = state.userBooks.filter(
        (book) => String(book.id) !== String(action.payload)
      );
    },

    // Clear user's books
    clearUserBooks: (state) => {
      state.userBooks = [];
    },

    // Reset pagination
    resetPagination: (state) => {
      state.books = [];
      state.pagination = { ...initialState.pagination };
    }
  }
});

// Export actions
export const {
  setAllBooks,
  setBooks,
  setBookById,
  setBooksUser,
  setAddUserToBook,
  setDeleteUserToBook,
  clearUserBooks,
  resetPagination
} = bookSlice.actions;

// Export reducer
export default bookSlice.reducer;
