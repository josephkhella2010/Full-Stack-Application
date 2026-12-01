import { call, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";
import axios from "axios";
import { toast } from "react-toastify";

import { apiRequest } from "../../../utilities/HeaderFunction";
import { loginWithGoogle } from "../../../utilities/GoogleLogin";
import type { UserType } from "../../../utilities/interfaces";

import { setUserStore } from "../../reduxSlices/userSlice/UserSlice";

import {
  setLoading,
  setError,
  setClearLoading,
  setSuccess,
  setGoogleLoginSuccess
} from "../../reduxSlices/LoadingSlice/LoadingAndErrorSlice";

// Google login API response
interface GoogleLoginResponseType {
  success: boolean;
  message: string;
  token: string;
  user: UserType;
}

// 1. API function
async function FetchGoogleLoginUrl(
  idToken: string
): Promise<GoogleLoginResponseType> {
  const data = await apiRequest({
    api: "google",
    endpoint: "",
    method: "POST",
    body: { idToken }
  });

  return data;
}

// 2. Google Login Saga
function* FetchGoogleLoginUser(): SagaIterator {
  try {
    yield put(setLoading());
    yield put(setSuccess(false));
    yield put(setGoogleLoginSuccess(false));

    // Get Firebase ID token from Google popup
    const idToken: string = yield call(loginWithGoogle);

    // Send ID token to backend
    const data: GoogleLoginResponseType = yield call(
      FetchGoogleLoginUrl,
      idToken
    );

    // Save user and token in Redux and localStorage
    yield put(
      setUserStore({
        userStoraged: data.user,
        token: data.token
      })
    );

    yield put(setSuccess(true));
    yield put(setGoogleLoginSuccess(true));

    toast.success(data.message || "Google login successful!");

    yield put(setClearLoading());
  } catch (error: unknown) {
    let message = "Google login failed. Please try again.";

    if (axios.isAxiosError(error)) {
      const serverMessage = error.response?.data?.message;

      if (typeof serverMessage === "string") {
        message = serverMessage;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }
    yield put(setGoogleLoginSuccess(false));

    yield put(setError(message));

    toast.error(message);

    yield put(setClearLoading());
  }
}

// 3. Watcher Saga
export function* WatchFetchGoogleLoginUser(): SagaIterator {
  yield takeLatest("FETCH_GOOGLE_LOGIN_USER", FetchGoogleLoginUser);
}
