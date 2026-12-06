import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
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
