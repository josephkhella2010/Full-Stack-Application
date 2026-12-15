import { all } from "redux-saga/effects";
import { WatchFetchGetUsers } from "./UserSaga/fetchUsersSaga";
import { WatchFetchRegisterUser } from "./UserSaga/fetchRegisterUserSaga";
import { WatchFetchLoginUser } from "./UserSaga/fetchLoginUser";
import { WatchFetchUserById } from "./UserSaga/fetchUserById";
import { WatchFetchDeleteUser } from "./UserSaga/fetchDeleteUser";
import { WatchFetchUpdateUser } from "./UserSaga/fetchUpdateUser";
import { watchFetchBooks } from "./bookSaga/fetchAllBooks";
import { watchFetchBookById } from "./bookSaga/fetchBookById";
import { watchAddBookToUser } from "./bookSaga/fetchAddBookToUser";
import { watchFetchUserBooks } from "./bookSaga/fetchAllBooksForUser";
import { watchDeleteUserBook } from "./bookSaga/fetchDeleteBookFromUser";
import { watchGetBookLoan } from "./LoanSaga/GetBookLoanSaga";
import { watchGetAllLoans } from "./LoanSaga/GetAllLoansSaga";
import { watchGetUserLoans } from "./LoanSaga/GetUserLoansSaga";
import { watchCreateLoanToUser } from "./LoanSaga/CreateLoanToUserSaga";
import { watchReturnLoan } from "./LoanSaga/returnLoanSaga";
import { WatchFetchGoogleLoginUser } from "./UserSaga/fetchLoginWithGoogleSaga";
import { WatchFetchAllReturnedBooks } from "./LoanSaga/GetAllReturnedBooksSaga";
import { watchFetchPaginationBook } from "./bookSaga/fetchPaginationBook";

export default function* RootSaga() {
  yield all([
    WatchFetchGetUsers(),
    WatchFetchRegisterUser(),
    WatchFetchLoginUser(),
    WatchFetchGoogleLoginUser(),
    WatchFetchUserById(),
    WatchFetchDeleteUser(),
    WatchFetchUpdateUser(),
    watchFetchBooks(),
    watchFetchPaginationBook(),
    watchFetchBookById(),
    watchAddBookToUser(),
    //watchFetchUserBooks(),
    watchFetchUserBooks(),
    watchDeleteUserBook(),
    watchGetUserLoans(),
    watchGetAllLoans(),
    watchGetBookLoan(),
    watchCreateLoanToUser(),
    watchReturnLoan(),
    WatchFetchAllReturnedBooks()
  ]);
}
