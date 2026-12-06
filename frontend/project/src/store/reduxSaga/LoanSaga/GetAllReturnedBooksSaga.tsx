import { call, put, select, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

import axios from "axios";
import { toast } from "react-toastify";

import { apiRequest } from "../../../utilities/HeaderFunction";

import type { GetAllReturnedBooksResponse } from "../../../utilities/interfaces";

import type { RootState } from "../../store";

import { setReturnedBooks } from "../../reduxSlices/loanSlice/LoanSlice";

import {
  setLoading,
  setError,
  setSuccess,
  setClearLoading
} from "../../reduxSlices/LoadingSlice/LoadingAndErrorSlice";

const FetchAllReturnedBooksUrl = (
  token: string
): Promise<GetAllReturnedBooksResponse> => {
  return apiRequest({
    api: "",
    endpoint: "returned-books",
    method: "GET",
    token
  });
};

function* FetchAllReturnedBooks(): SagaIterator {
  try {
    yield put(setLoading());
    yield put(setSuccess(false));

    const token: string | null = yield select(
      (state: RootState) => state.userSlice.userStore.token
    );

    if (!token) {
      throw new Error("You must be logged in to get returned books");
    }

    const data: GetAllReturnedBooksResponse = yield call(
      FetchAllReturnedBooksUrl,
      token
    );

    yield put(setReturnedBooks(data.returnedBooks));
    yield put(setSuccess(true));
  } catch (error: unknown) {
    let message = "Failed to get returned books";

    if (axios.isAxiosError(error)) {
      const serverMessage = error.response?.data?.message;

      if (typeof serverMessage === "string") {
        message = serverMessage;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }

    yield put(setError(message));
    toast.error(message);
  } finally {
    yield put(setClearLoading());
  }
}

export function* WatchFetchAllReturnedBooks(): SagaIterator {
  yield takeLatest("FETCH_ALL_RETURNED_BOOKS", FetchAllReturnedBooks);
}
