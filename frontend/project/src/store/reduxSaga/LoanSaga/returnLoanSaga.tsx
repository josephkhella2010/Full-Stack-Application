import { call, put, select, takeLatest } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { SagaIterator } from "redux-saga";
import axios from "axios";
import { toast } from "react-toastify";

import { apiRequest } from "../../../utilities/HeaderFunction";
import type { RootState } from "../../store";

import { setDeleteLoan } from "../../reduxSlices/loanSlice/LoanSlice";

import {
  setLoading,
  setError,
  setSuccess,
  setClearLoading
} from "../../reduxSlices/LoadingSlice/LoadingAndErrorSlice";

interface ReturnLoanResponse {
  success: boolean;
  message: string;
  loan: {
    id: number;
  };
  returnedBook: {
    id: number;
  };
}

const returnLoanRequest = (loanId: number, token: string) =>
  apiRequest({
    api: "return-loan/",
    endpoint: `${loanId}`,
    method: "DELETE",
    token
  });

function* returnLoanSaga(action: PayloadAction<number>): SagaIterator {
  try {
    yield put(setLoading());
    yield put(setSuccess(false));

    const token: string | null = yield select(
      (state: RootState) => state.userSlice.userStore.token
    );

    if (!token) {
      throw new Error("You must be logged in to return a book");
    }

    const response: ReturnLoanResponse = yield call(
      returnLoanRequest,
      action.payload,
      token
    );

    // Remove the active loan from Redux
    yield put(setDeleteLoan(response.loan.id));

    yield put(setSuccess(true));

    toast.success(response.message || "Book returned successfully");
  } catch (error: unknown) {
    let message = "Failed to return book";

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

export function* watchReturnLoan() {
  yield takeLatest("RETURN_LOAN", returnLoanSaga);
}
