import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { LoanType } from "../../../utilities/interfaces";

interface InitialStateType {
  loans: LoanType[];
  userLoans: LoanType[];
  activeLoan: LoanType | null;
}

const initialState: InitialStateType = {
  loans: [],
  userLoans: [],
  activeLoan: null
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
        state.loans = state.loans.filter((book) => String(book.id) !== id);
        state.userLoans = state.userLoans.filter(
          (book) => String(book.id) !== id
        );
      }
    }
  }
});

export const {
  setLoans,
  setUserLoans,
  setAddLoanToUser,
  setActiveLoan,
  setDeleteLoan
} = loanSlice.actions;

export default loanSlice.reducer;
