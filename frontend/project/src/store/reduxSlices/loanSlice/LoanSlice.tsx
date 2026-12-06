import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { LoanType, ReturnedBookType } from "../../../utilities/interfaces";

interface InitialStateType {
  loans: LoanType[];
  userLoans: LoanType[];
  activeLoan: LoanType | null;
  returnedBooks: ReturnedBookType[];
}

const initialState: InitialStateType = {
  loans: [],
  userLoans: [],
  activeLoan: null,
  returnedBooks: []
};

const loanSlice = createSlice({
  name: "loanSlice",
  initialState,

  reducers: {
    setLoans: (state, action: PayloadAction<LoanType[]>) => {
      state.loans = action.payload;
    },

    setUserLoans: (state, action: PayloadAction<LoanType[]>) => {
      state.userLoans = action.payload;
    },

    setAddLoanToUser: (state, action: PayloadAction<LoanType>) => {
      state.userLoans.unshift(action.payload);
    },

    setActiveLoan: (state, action: PayloadAction<LoanType | null>) => {
      state.activeLoan = action.payload;
    },

    setDeleteLoan: (state, action: PayloadAction<string | number>) => {
      const id = String(action.payload);

      if (id) {
        state.loans = state.loans.filter((loan) => String(loan.id) !== id);

        state.userLoans = state.userLoans.filter(
          (loan) => String(loan.id) !== id
        );

        if (String(state.activeLoan?.id) === id) {
          state.activeLoan = null;
        }
      }
    },

    setReturnedBooks: (state, action: PayloadAction<ReturnedBookType[]>) => {
      state.returnedBooks = action.payload;
    }
  }
});

export const {
  setLoans,
  setUserLoans,
  setAddLoanToUser,
  setActiveLoan,
  setDeleteLoan,
  setReturnedBooks
} = loanSlice.actions;

export default loanSlice.reducer;
