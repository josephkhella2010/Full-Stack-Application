/* import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";

function BookDetailsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { id } = useParams<{ id: string }>();

  const book = useSelector((state: RootState) => state.bookSlice.bookById);

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged,
  );

  const isLoading = useSelector(
    (state: RootState) => state.loadingErrorSlice.isLoading,
  );

  const error = useSelector(
    (state: RootState) => state.loadingErrorSlice.error,
  );

  // Check whether the book belongs to the logged-in user
  const alreadyAdded = book?.userId === user?.firebaseUid;

  // Check whether another user has added the book
  const alreadyTaken =
    book?.userId !== null &&
    book?.userId !== undefined &&
    book?.userId !== user?.firebaseUid;

  useEffect(() => {
    if (id) {
      dispatch({
        type: "FETCH_BOOK_BY_ID",
        payload: Number(id),
      });
    }

    if (user?.firebaseUid) {
      dispatch({
        type: "FETCH_USER_BOOKS",
        payload: user.firebaseUid,
      });
    }
  }, [dispatch, id, user?.firebaseUid]);

  // Add book to logged-in user's library
  const handleAddBook = () => {
    if (
      !book ||
      !user?.firebaseUid ||
      alreadyAdded ||
      alreadyTaken ||
      isLoading
    ) {
      return;
    }

    dispatch({
      type: "ADD_BOOK_TO_USER",
      payload: {
        bookId: book.id,
        userId: user.firebaseUid,
      },
    });
  };

  if (isLoading) {
    return <p>Loading book...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!book) {
    return <p>Book not found.</p>;
  }



  return (
    <div>
      <h1>{book.title}</h1>
      <h2>{book.author}</h2>
      <p>{book.description}</p>

      {book.imgs?.map((img, index) => (
        <img key={index} src={img} alt={book.title} width="200" />
      ))}

      <div>
        <button
          onClick={handleAddBook}
          disabled={
            !user?.firebaseUid || alreadyAdded || alreadyTaken || isLoading
          }
        >
          {alreadyAdded
            ? "Already in My Library"
            : alreadyTaken
              ? "Already taken"
              : !user?.firebaseUid
                ? "Login to add book"
                : "Add to My Library"}
        </button>

        <button>Loan</button>
      </div>
    </div>
  );
}

export default BookDetailsPage;
 */

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";

function BookDetailsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { id } = useParams<{ id: string }>();

  const book = useSelector((state: RootState) => state.bookSlice.bookById);

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  const activeLoan = useSelector(
    (state: RootState) => state.loanSlice.activeLoan
  );

  const isLoading = useSelector(
    (state: RootState) => state.loadingErrorSlice.isLoading
  );

  const error = useSelector(
    (state: RootState) => state.loadingErrorSlice.error
  );

  const alreadyAdded = book?.userId === user?.firebaseUid;

  const alreadyTaken =
    book?.userId !== null &&
    book?.userId !== undefined &&
    book?.userId !== user?.firebaseUid;

  ////
  const isAlreadyLoaned =
    activeLoan?.status === "active" &&
    String(activeLoan.bookId) === String(book?.id);

  const isMyLoan = isAlreadyLoaned && activeLoan?.userId === user?.firebaseUid;

  const isAnotherUsersLoan =
    isAlreadyLoaned && activeLoan?.userId !== user?.firebaseUid;

  //////

  useEffect(() => {
    if (id) {
      const bookId = Number(id);

      dispatch({
        type: "FETCH_BOOK_BY_ID",
        payload: bookId
      });

      dispatch({
        type: "FETCH_BOOK_LOAN",
        payload: bookId
      });
    }

    if (user?.firebaseUid) {
      dispatch({
        type: "FETCH_USER_BOOKS",
        payload: user.firebaseUid
      });
    }
  }, [dispatch, id, user?.firebaseUid]);

  const handleAddBook = () => {
    if (
      !book ||
      !user?.firebaseUid ||
      alreadyAdded ||
      alreadyTaken ||
      isLoading
    ) {
      return;
    }

    dispatch({
      type: "ADD_BOOK_TO_USER",
      payload: {
        bookId: book.id,
        userId: user.firebaseUid
      }
    });
  };

  const handleLoanBook = () => {
    if (!book || !user?.firebaseUid || isAlreadyLoaned || isLoading) {
      return;
    }

    dispatch({
      type: "CREATE_LOAN",
      payload: book.id
    });
  };

  if (isLoading) {
    return <p>Loading book...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!book) {
    return <p>Book not found.</p>;
  }

  return (
    <div>
      <h1>{book.title}</h1>
      <h2>{book.author}</h2>
      <p>{book.description}</p>

      {book.imgs?.map((img, index) => (
        <img key={index} src={img} alt={book.title} width="200" />
      ))}

      <div>
        <button
          onClick={handleAddBook}
          disabled={
            !user?.firebaseUid || alreadyAdded || alreadyTaken || isLoading
          }
        >
          {alreadyAdded
            ? "Already in My Library"
            : alreadyTaken
              ? "Already taken"
              : !user?.firebaseUid
                ? "Login to add book"
                : "Add to My Library"}
        </button>
        <div>
          {!user?.firebaseUid ? (
            <>
              <button disabled>Login to loan this book</button>
              <button disabled>Return Book</button>
            </>
          ) : isMyLoan ? (
            <>
              <button disabled>You have already borrowed this book</button>

              <button
                onClick={() =>
                  dispatch({
                    type: "RETURN_LOAN",
                    payload: activeLoan.id
                  })
                }
                disabled={isLoading}
              >
                Return Book
              </button>
            </>
          ) : isAnotherUsersLoan ? (
            <>
              <button disabled>This book is borrowed by another user</button>
              <button disabled>Return Book</button>
            </>
          ) : (
            <>
              <button onClick={handleLoanBook} disabled={isLoading}>
                Loan Book
              </button>
              <button disabled>Return Book</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookDetailsPage;
