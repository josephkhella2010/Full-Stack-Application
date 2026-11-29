import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";

function MyLoansPage() {
  const dispatch = useDispatch<AppDispatch>();

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  const userLoans = useSelector(
    (state: RootState) => state.loanSlice.userLoans
  );

  const isLoading = useSelector(
    (state: RootState) => state.loadingErrorSlice.isLoading
  );

  const error = useSelector(
    (state: RootState) => state.loadingErrorSlice.error
  );

  useEffect(() => {
    if (user?.firebaseUid) {
      dispatch({
        type: "FETCH_USER_LOANS"
      });
    }
  }, [dispatch, user?.firebaseUid]);

  if (!user?.firebaseUid) {
    return <p>Please log in to see your loans.</p>;
  }

  if (isLoading) {
    return <p>Loading your loans...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>My Loans</h1>

      {userLoans.length === 0 ? (
        <p>You haven't borrowed any books yet.</p>
      ) : (
        <div>
          {userLoans.map((loan) => (
            <div key={loan.id}>
              <h2>{loan.book?.title || "Book title unavailable"}</h2>

              <p>Author: {loan.book?.author || "Unknown"}</p>

              <p>Loan date: {new Date(loan.loanDate).toLocaleDateString()}</p>

              <p>Due date: {new Date(loan.dueDate).toLocaleDateString()}</p>

              <p>Status: {loan.status}</p>

              {loan.returnedAt && (
                <p>
                  Returned: {new Date(loan.returnedAt).toLocaleDateString()}
                </p>
              )}

              <Link to={`/book/${loan.bookId}`}>View book</Link>
              <button
                onClick={() =>
                  dispatch({
                    type: "RETURN_LOAN",
                    payload: loan.id
                  })
                }
                disabled={isLoading || loan.status === "returned"}
              >
                Return Book
              </button>

              <hr />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyLoansPage;
