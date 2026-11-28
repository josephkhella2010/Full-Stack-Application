
import { z } from "zod";

// Create a loan
export const createLoanSchema = z.object({
  bookId: z.coerce
    .number()
    .int("Book ID must be an integer")
    .positive("Book ID must be a positive number"),
});

// Validate loan ID in route parameters
export const loanIdSchema = z.object({
  id: z.coerce
    .number()
    .int("Loan ID must be an integer")
    .positive("Loan ID must be a positive number"),
});

// Validate book ID in route parameters
export const loanBookIdSchema = z.object({
  bookId: z.coerce
    .number()
    .int("Book ID must be an integer")
    .positive("Book ID must be a positive number"),
});

// Validate loan status
export const updateLoanStatusSchema = z.object({
  status: z.enum(["active", "returned"], {
    message: "Status must be active or returned",
  }),
});



// TypeScript types
export type CreateLoanInput = z.infer<typeof createLoanSchema>;
export type LoanIdInput = z.infer<typeof loanIdSchema>;
export type UpdateLoanStatusInput = z.infer<typeof updateLoanStatusSchema>;
