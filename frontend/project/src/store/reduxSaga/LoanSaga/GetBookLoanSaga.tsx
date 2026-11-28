
import { call, put, select, takeLatest } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

import { apiRequest } from "../../../utilities/HeaderFunction";
import type { RootState } from "../../store";
import type { LoanType } from "../../../utilities/interfaces";

import { setActiveLoan } from "../../reduxSlices/loanSlice/LoanSlice";

import {
  setLoading,
  setError,
  setClearLoading,
} from "../../reduxSlices/LoadingSlice/LoadingAndErrorSlice";

interface BookLoanStatusResponse {
  success: boolean;
  alreadyLoaned: boolean;
  loan: LoanType | null;
}

const getBookLoanRequest = (bookId: number, token: string) =>
  apiRequest({
    api: "loans/book/",
    endpoint: `${bookId}`,
    method: "GET",
    token,
  });

function* getBookLoanSaga(action: PayloadAction<number>) {
  try {
    yield put(setLoading());

    const token: string | null = yield select(
      (state: RootState) => state.userSlice.userStore.token,
    );

    if (!token) {
      throw new Error("You must be logged in to check loan status");
    }

    const response: BookLoanStatusResponse = yield call(
      getBookLoanRequest,
      action.payload,
      token,
    );

    yield put(setActiveLoan(response.loan));
    yield put(setClearLoading());
  } catch (error) {
    let message = "Failed to fetch book loan status";

    if (axios.isAxiosError(error)) {
      message = error.response?.data?.message || message;
    } else if (error instanceof Error) {
      message = error.message;
    }

    yield put(setError(message));
    yield put(setClearLoading());
  }
}

export function* watchGetBookLoan() {
  yield takeLatest("FETCH_BOOK_LOAN", getBookLoanSaga);
}
