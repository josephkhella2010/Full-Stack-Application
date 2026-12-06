import { z } from "zod";

export const createReturnedBookSchema = z.object({
  bookId: z.number().int().positive("Book ID must be a positive number"),

  userId: z.string().trim().min(1, "User ID is required"),
  username: z.string().trim().min(1, "Username is required"),
  firstname: z.string().trim().min(1, "First name is required"),
  lastname: z.string().trim().min(1, "Last name is required"),

  loanDate: z.coerce.date({
    error: "Invalid loan date"
  }),

  dueDate: z.coerce.date({
    error: "Invalid due date"
  }),

  returnedAt: z.coerce.date({
    error: "Invalid return date"
  })
});

export const returnedBookIdSchema = z.object({
  id: z.coerce.number().int().positive("Invalid returned book ID")
});

export const returnedBookResponseSchema = z.object({
  returnedBookId: z.number(),
  book: z
    .object({
      id: z.number(),
      title: z.string(),
      author: z.string()
    })
    .nullable(),
  firstname: z.string(),
  lastname: z.string(),
  username: z.string(),
  person: z.string(),
  borrowedAt: z.date(),
  dueDate: z.date(),
  returnedAt: z.date()
});

export const getAllReturnedBooksResponseSchema = z.array(
  returnedBookResponseSchema
);

export type ReturnedBookResponseType = z.infer<
  typeof returnedBookResponseSchema
>;

export type CreateReturnedBookType = z.infer<typeof createReturnedBookSchema>;
