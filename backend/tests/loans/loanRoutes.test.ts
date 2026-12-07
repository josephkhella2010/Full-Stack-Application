import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";

import { app } from "../../server.js";
import { Loan } from "../../models/LoanSchema.js";
import { Book } from "../../models/BookSchema.js";

const { mockAuthEnabled, mockFirebaseUid } = vi.hoisted(() => ({
  mockAuthEnabled: { value: true },
  mockFirebaseUid: "firebase-user-123"
}));

// Mock Firebase authentication
vi.mock("../../middleware/firebaseAuth.js", () => {
  const mockAuth = (req: Request, _res: Response, next: NextFunction) => {
    if (mockAuthEnabled.value) {
      (
        req as Request & {
          auth?: { payload: { sub: string } };
        }
      ).auth = {
        payload: { sub: mockFirebaseUid }
      };
    }

    next();
  };

  return {
    default: mockAuth,
    firebaseAuth: mockAuth
  };
});

beforeEach(() => {
  vi.clearAllMocks();
  mockAuthEnabled.value = true;
});

// ==========================================
// GET /api/loans/book/:bookId
// ==========================================

describe("GET /api/loans/book/:bookId", () => {
  // 1. Active loan exists
  it("should return true when the book is already loaned", async () => {
    const mockLoan = {
      id: 10,
      bookId: 1,
      userId: "user-123",
      status: "active",
      loanDate: "2026-11-01",
      dueDate: "2026-11-15"
    };

    vi.spyOn(Book, "findByPk").mockResolvedValue({
      id: 1
    } as unknown as Awaited<ReturnType<typeof Book.findByPk>>);

    vi.spyOn(Loan, "findOne").mockResolvedValue(
      mockLoan as unknown as Awaited<ReturnType<typeof Loan.findOne>>
    );

    const response = await request(app).get("/api/loans/book/1");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.alreadyLoaned).toBe(true);
    expect(response.body.loan).toEqual(mockLoan);
  });

  // 2. No active loan
  it("should return false when the book is available", async () => {
    vi.spyOn(Book, "findByPk").mockResolvedValue({
      id: 1
    } as unknown as Awaited<ReturnType<typeof Book.findByPk>>);

    vi.spyOn(Loan, "findOne").mockResolvedValue(null);

    const response = await request(app).get("/api/loans/book/1");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      message: "Book loan status fetched successfully",
      alreadyLoaned: false,
      loan: null
    });
  });

  // 3. Book not found
  it("should return 404 when the book does not exist", async () => {
    vi.spyOn(Book, "findByPk").mockResolvedValue(null);

    const response = await request(app).get("/api/loans/book/1");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Book not found");
    expect(Loan.findOne).not.toHaveBeenCalled();
  });

  // 4. Invalid book ID
  it("should return 400 when the book ID is invalid", async () => {
    const response = await request(app).get("/api/loans/book/invalid");

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid book ID");
  });

  // 5. Database error
  it("should return 500 when fetching loan status fails", async () => {
    vi.spyOn(Book, "findByPk").mockRejectedValue(new Error("Database error"));

    const response = await request(app).get("/api/loans/book/1");

    expect(response.status).toBe(500);
    expect(response.body.message).toBe("Failed to fetch book loan status");
  });
});

// ==========================================
// POST /api/loans
// ==========================================

describe("POST /api/loans", () => {
  // 6. Successfully create a loan
  it("should create a loan successfully", async () => {
    const mockLoan = {
      get: vi.fn().mockReturnValue(10)
    };

    const mockLoanWithDetails = {
      id: 10,
      bookId: 1,
      userId: mockFirebaseUid,
      status: "active",
      book: {
        id: 1,
        title: "The Hobbit"
      },
      user: {
        id: 1,
        username: "testuser"
      }
    };

    vi.spyOn(Book, "findByPk").mockResolvedValue({
      id: 1
    } as unknown as Awaited<ReturnType<typeof Book.findByPk>>);

    vi.spyOn(Loan, "findOne").mockResolvedValue(null);

    vi.spyOn(Loan, "create").mockResolvedValue(
      mockLoan as unknown as Awaited<ReturnType<typeof Loan.create>>
    );

    vi.spyOn(Loan, "findByPk").mockResolvedValue(
      mockLoanWithDetails as unknown as Awaited<
        ReturnType<typeof Loan.findByPk>
      >
    );

    const response = await request(app).post("/api/loans").send({ bookId: 1 });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Book loan created successfully");
    expect(response.body.loan).toEqual(mockLoanWithDetails);

    expect(Loan.create).toHaveBeenCalledWith(
      expect.objectContaining({
        bookId: 1,
        userId: mockFirebaseUid,
        status: "active",
        dueDate: expect.any(Date)
      })
    );
  });

  // 7. Invalid request body
  it("should return 400 when the request body is invalid", async () => {
    const response = await request(app).post("/api/loans").send({});

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid loan information");
  });

  // 8. Missing authentication
  it("should return 401 when authentication is missing", async () => {
    mockAuthEnabled.value = false;

    const response = await request(app).post("/api/loans").send({ bookId: 1 });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("User authentication failed");
  });

  // 9. Book not found
  it("should return 404 when the book does not exist", async () => {
    vi.spyOn(Book, "findByPk").mockResolvedValue(null);

    const response = await request(app).post("/api/loans").send({ bookId: 1 });

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Book not found");
  });

  // 10. Book already loaned
  it("should return 409 when the book already has an active loan", async () => {
    vi.spyOn(Book, "findByPk").mockResolvedValue({
      id: 1
    } as unknown as Awaited<ReturnType<typeof Book.findByPk>>);

    vi.spyOn(Loan, "findOne").mockResolvedValue({
      id: 10
    } as unknown as Awaited<ReturnType<typeof Loan.findOne>>);

    const response = await request(app).post("/api/loans").send({ bookId: 1 });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe("This book is already loaned");

    expect(Loan.create).not.toHaveBeenCalled();
  });

  // 11. Database error
  it("should return 500 when creating a loan fails", async () => {
    vi.spyOn(Book, "findByPk").mockResolvedValue({
      id: 1
    } as unknown as Awaited<ReturnType<typeof Book.findByPk>>);

    vi.spyOn(Loan, "findOne").mockResolvedValue(null);

    vi.spyOn(Loan, "create").mockRejectedValue(new Error("Database error"));

    const response = await request(app).post("/api/loans").send({ bookId: 1 });

    expect(response.status).toBe(500);
    expect(response.body.message).toBe("Failed to create loan");
  });
});
