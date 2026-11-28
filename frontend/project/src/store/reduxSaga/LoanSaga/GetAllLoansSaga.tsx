
import { call, put, select, takeLatest } from "redux-saga/effects";
import axios from "axios";

import { apiRequest } from "../../../utilities/HeaderFunction";
import type { RootState } from "../../store";
import type { LoanType } from "../../../utilities/interfaces";

import { setLoans } from "../../reduxSlices/loanSlice/LoanSlice";

import {
  setLoading,
  setError,
  setSuccess,
  setClearLoading,
} from "../../reduxSlices/LoadingSlice/LoadingAndErrorSlice";

interface GetAllLoansResponse {
  success: boolean;
  message: string;
  count: number;
  loans: LoanType[];
}

const getAllLoansRequest = (token: string) =>
  apiRequest({
    api: "loans",
    endpoint: "",
    method: "GET",
    token,
  });

function* getAllLoansSaga() {
  try {
    yield put(setLoading());

    const token: string | null = yield select(
      (state: RootState) => state.userSlice.userStore.token,
    );

    if (!token) {
      throw new Error("You must be logged in to fetch all loans");
    }

    const response: GetAllLoansResponse = yield call(
      getAllLoansRequest,
      token,
    );

    yield put(setLoans(response.loans));
    yield put(setSuccess(true));
    yield put(setClearLoading());
  } catch (error) {
    let message = "Failed to fetch all loans";

    if (axios.isAxiosError(error)) {
      message = error.response?.data?.message || message;
    } else if (error instanceof Error) {
      message = error.message;
    }

    yield put(setError(message));
    yield put(setClearLoading());
  }
}

export function* watchGetAllLoans() {
  yield takeLatest("FETCH_ALL_LOANS", getAllLoansSaga);
}
