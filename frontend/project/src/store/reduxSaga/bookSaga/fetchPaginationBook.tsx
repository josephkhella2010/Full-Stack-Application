import { call, put, select, takeLatest } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

import { setBooks } from "../../reduxSlices/bookSlice/BookSlice";

import {
  setLoading,
  setError,
  setSuccess,
  setClearLoading
} from "../../reduxSlices/LoadingSlice/LoadingAndErrorSlice";

import { apiRequest } from "../../../utilities/HeaderFunction";

import type { RootState } from "../../store";
import type { BookType } from "../../../utilities/interfaces";

// Query parameters
interface PaginationBookQuery extends Record<
  string,
  string | number | boolean | undefined
> {
  page?: number;
  limit?: number;
  title?: string;
  category?: "drama" | "technology" | "comedy" | "crime";
  sortBy?: "date" | "title";
  dateOrder?: "asc" | "desc";
  titleOrder?: "az" | "za";
}

// Pagination response
interface PaginationType {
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

// API response
interface GetPaginationBooksResponse {
  success: boolean;
  message: string;
  books: BookType[];
  pagination: PaginationType;
}

// GET paginated books request
const getPaginationBooksRequest = (
  token: string,
  params?: PaginationBookQuery
) => {
  return apiRequest({
    api: "pagination",
    endpoint: "/books",
    method: "GET",
    token,
    params
  });
};

// Fetch paginated books saga
function* fetchPaginationBookSaga(
  action: PayloadAction<PaginationBookQuery | undefined>
) {
  try {
    yield put(setLoading());

    // Get Firebase token from Redux store
    const token: string | null = yield select(
      (state: RootState) => state.userSlice.userStore.token
    );

    if (!token) {
      throw new Error("You must be logged in to fetch books");
    }

    // Fetch paginated books from backend
    const response: GetPaginationBooksResponse = yield call(
      getPaginationBooksRequest,
      token,
      action.payload
    );

    // Save books and pagination information in Redux
    yield put(
      setBooks({
        books: response.books,
        pagination: response.pagination
      })
    );

    yield put(setSuccess(true));
    yield put(setClearLoading());
  } catch (error) {
    let message = "Failed to fetch paginated books";

    if (axios.isAxiosError(error)) {
      message = error.response?.data?.message || message;
    } else if (error instanceof Error) {
      message = error.message;
    }

    yield put(setError(message));
    yield put(setClearLoading());
  }
}

// Watcher saga
export function* watchFetchPaginationBook() {
  yield takeLatest("FETCH_PAGINATION_BOOKS", fetchPaginationBookSaga);
}
