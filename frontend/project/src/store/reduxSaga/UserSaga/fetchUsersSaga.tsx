/* import { call, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";
import type { PayloadAction } from "@reduxjs/toolkit";

import {
  setClearLoading,
  setError,
  setLoading,
  setSuccess,
} from "../../reduxSlices/LoadingSlice/LoadingAndErrorSlice";

import { setUsers } from "../../reduxSlices/userSlice/UserSlice";
import { apiRequest } from "../../../utilities/HeaderFunction";

import type { UserType } from "../../../utilities/interfaces";

// API response type
interface UsersResponse {
  success: boolean;
  count: number;
  users: UserType[];
}

// 1. Fetch API function
async function FetchApiUrl(): Promise<UserType[]> {
  const data: UsersResponse = await apiRequest({
    api: "users",
    method: "GET",
    endpoint: "",

  });

  return data.users;
}

// 2. Saga function
function* FetchGetUsers(
  _action: PayloadAction<string | undefined>,
): SagaIterator {
  try {
    yield put(setLoading());

    const users: UserType[] = yield call(FetchApiUrl);

    yield put(setUsers(users));
    yield put(setSuccess(true));
  } catch (error: unknown) {
    let message = "Something went wrong";

    if (error instanceof Error) {
      message = error.message;
    }

    yield put(setError(message));
  } finally {
    yield put(setClearLoading());
  }
}

// 3. Watcher
export function* WatchFetchGetUsers(): SagaIterator {
  yield takeLatest("FETCH_ALL_USERS", FetchGetUsers);
}
 */


import { call, put, select, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

import {
  setClearLoading,
  setError,
  setLoading,
  setSuccess
} from "../../reduxSlices/LoadingSlice/LoadingAndErrorSlice";

import { setUsers } from "../../reduxSlices/userSlice/UserSlice";
import { apiRequest } from "../../../utilities/HeaderFunction";

import type { UserType } from "../../../utilities/interfaces";
import type { RootState } from "../../store";

interface UsersResponse {
  success: boolean;
  count: number;
  users: UserType[];
}

// 1. API function
async function FetchApiUrl(token: string): Promise<UsersResponse> {
  const data = await apiRequest({
    api: "users",
    method: "GET",
    endpoint: "",
    token
  });

  return data;
}

// 2. Get all users Saga
function* FetchGetUsers(
  _action: PayloadAction<string | undefined>
): SagaIterator {
  try {
    yield put(setLoading());
    yield put(setError(null));
    yield put(setSuccess(false));

    const token: string | null = yield select(
      (state: RootState) => state.userSlice.userStore.token
    );

    if (!token) {
      throw new Error("You must log in first");
    }

    const data: UsersResponse = yield call(FetchApiUrl, token);

    yield put(setUsers(data.users));
    yield put(setSuccess(true));

    toast.success("Users loaded successfully!");
  } catch (error: unknown) {
    let message = "Failed to retrieve users";

    if (axios.isAxiosError(error)) {
      const serverMessage = error.response?.data?.message;

      if (typeof serverMessage === "string") {
        message = serverMessage;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }

    yield put(setError(message));
    yield put(setSuccess(false));

    toast.error(message);
  } finally {
    yield put(setClearLoading());
  }
}

// 3. Watcher Saga
export function* WatchFetchGetUsers(): SagaIterator {
  yield takeLatest("FETCH_ALL_USERS", FetchGetUsers);
}
