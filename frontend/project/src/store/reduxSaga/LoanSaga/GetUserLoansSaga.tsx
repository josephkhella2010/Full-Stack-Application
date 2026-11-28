
import { call, put, select, takeLatest } from "redux-saga/effects";
import axios from "axios";

import { apiRequest } from "../../../utilities/HeaderFunction";
import type { RootState } from "../../store";
import type { LoanType } from "../../../utilities/interfaces";

import { setUserLoans } from "../../reduxSlices/loanSlice/LoanSlice";

import {
  setLoading,
  setError,
  setSuccess,
  setClearLoading,
} from "../../reduxSlices/LoadingSlice/LoadingAndErrorSlice";

interface GetUserLoansResponse {
  success: boolean;
  message: string;
  count: number;
  loans: LoanType[];
}

const getUserLoansRequest = (token: string) =>
  apiRequest({
    api: "my-loans",
    endpoint: "",
    method: "GET",
    token,
  });

function* getUserLoansSaga() {
  try {
    yield put(setLoading());

    const token: string | null = yield select(
      (state: RootState) => state.userSlice.userStore.token,
    );

    if (!token) {
      throw new Error("You must be logged in to fetch your loans");
    }

    const response: GetUserLoansResponse = yield call(
      getUserLoansRequest,
      token,
    );

    yield put(setUserLoans(response.loans));
    yield put(setSuccess(true));
    yield put(setClearLoading());
  } catch (error) {
    let message = "Failed to fetch your loans";

    if (axios.isAxiosError(error)) {
      message = error.response?.data?.message || message;
    } else if (error instanceof Error) {
      message = error.message;
    }

    yield put(setError(message));
    yield put(setClearLoading());
  }
}

export function* watchGetUserLoans() {
  yield takeLatest("FETCH_USER_LOANS", getUserLoansSaga);
}
