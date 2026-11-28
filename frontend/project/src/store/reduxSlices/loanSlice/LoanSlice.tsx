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
  activeLoan: null,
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
  },
});

export const {
  setLoans,
  setUserLoans,
  setAddLoanToUser,
  setActiveLoan,
} = loanSlice.actions;

export default loanSlice.reducer;