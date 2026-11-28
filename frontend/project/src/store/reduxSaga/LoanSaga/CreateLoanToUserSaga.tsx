
import { call, put, select, takeLatest } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

import { apiRequest } from "../../../utilities/HeaderFunction";
import type { RootState } from "../../store";
import type { LoanType } from "../../../utilities/interfaces";

import { setAddLoanToUser } from "../../reduxSlices/loanSlice/LoanSlice";

import {
  setLoading,
  setError,
  setSuccess,
  setClearLoading,
} from "../../reduxSlices/LoadingSlice/LoadingAndErrorSlice";

interface CreateLoanResponse {
  success: boolean;
  message: string;
  loan: LoanType;
}

const createLoanRequest = (bookId: number, token: string) =>
  apiRequest({
    api: "loans",
    endpoint: "",
    method: "POST",
    token,
    body: { bookId },
  });

function* createLoanSaga(action: PayloadAction<number>) {
  try {
    yield put(setLoading());

    const token: string | null = yield select(
      (state: RootState) => state.userSlice.userStore.token,
    );

    if (!token) {
      throw new Error("You must be logged in to loan a book");
    }

    const response: CreateLoanResponse = yield call(
      createLoanRequest,
      action.payload,
      token,
    );

    yield put(setAddLoanToUser(response.loan));

    // Refresh the book's loan status
    yield put({
      type: "FETCH_BOOK_LOAN",
      payload: response.loan.bookId,
    });

    yield put(setSuccess(true));

    toast.success(response.message);

    yield put(setClearLoading());
  } catch (error) {
    let message = "Failed to create loan";

    if (axios.isAxiosError(error)) {
      message = error.response?.data?.message || message;
    } else if (error instanceof Error) {
      message = error.message;
    }

    yield put(setError(message));
    toast.error(message);
    yield put(setClearLoading());
  }
}

export function* watchCreateLoanToUser() {
  yield takeLatest("CREATE_LOAN", createLoanSaga);
}
