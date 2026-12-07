import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import type { Transaction } from "sequelize";

import { app } from "../../server.js";
import { sequelize } from "../../config/database.js";
import { Loan } from "../../models/LoanSchema.js";
import { ReturnedBook } from "../../models/ReturnedBookSchema.js";
import { User } from "../../models/UserSchema.js";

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

// Mock transaction object
const mockTransaction = {
  LOCK: { UPDATE: "UPDATE" }
} as unknown as Transaction;

// Execute the callback passed to sequelize.transaction
async function runTransaction<T>(
  callback: (transaction: Transaction) => Promise<T>
): Promise<T> {
  return callback(mockTransaction);
}

describe("DELETE /api/return-loan/:id", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    mockAuthEnabled.value = true;

    vi.spyOn(sequelize, "transaction").mockImplementation(
      runTransaction as typeof sequelize.transaction
    );

    vi.spyOn(Loan, "findByPk");
    vi.spyOn(User, "findOne");
    vi.spyOn(ReturnedBook, "create");
  });

  it("should successfully return a book", async () => {
    const mockLoan = {
      getDataValue: vi.fn((field: string) => {
        const values: Record<string, unknown> = {
          userId: mockFirebaseUid,
          bookId: 10,
          loanDate: new Date("2026-12-01"),
          dueDate: new Date("2026-12-15")
        };

        return values[field];
      }),
      destroy: vi.fn().mockResolvedValue(undefined)
    };

    const mockUser = {
      getDataValue: vi.fn((field: string) => {
        const values: Record<string, unknown> = {
          firstname: "John",
          lastname: "Doe",
          username: "johndoe"
        };

        return values[field];
      })
    };

    const mockHistory = {
      id: 20,
      bookId: 10,
      userId: mockFirebaseUid
    };

    vi.spyOn(Loan, "findByPk").mockResolvedValue(
      mockLoan as unknown as Awaited<ReturnType<typeof Loan.findByPk>>
    );

    vi.spyOn(User, "findOne").mockResolvedValue(
      mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
    );

    vi.spyOn(ReturnedBook, "create").mockResolvedValue(
      mockHistory as unknown as Awaited<ReturnType<typeof ReturnedBook.create>>
    );

    const response = await request(app).delete("/api/return-loan/1");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Book returned successfully");
    expect(response.body.loan.id).toBe(1);

    expect(Loan.findByPk).toHaveBeenCalledWith(
      1,
      expect.objectContaining({
        lock: "UPDATE"
      })
    );

    expect(User.findOne).toHaveBeenCalled();
    expect(ReturnedBook.create).toHaveBeenCalled();
    expect(mockLoan.destroy).toHaveBeenCalled();
  });

  it("should return 400 when the loan ID is invalid", async () => {
    const response = await request(app).delete("/api/return-loan/invalid");

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid loan ID");

    expect(Loan.findByPk).not.toHaveBeenCalled();
  });

  it("should return 401 when authentication is missing", async () => {
    mockAuthEnabled.value = false;

    const response = await request(app).delete("/api/return-loan/1");

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("User authentication failed");

    expect(Loan.findByPk).not.toHaveBeenCalled();
  });

  it("should return 404 when the loan does not exist", async () => {
    vi.spyOn(Loan, "findByPk").mockResolvedValue(null);

    const response = await request(app).delete("/api/return-loan/1");

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Loan not found");
  });

  it("should return 403 when the loan belongs to another user", async () => {
    const mockLoan = {
      getDataValue: vi.fn((field: string) => {
        if (field === "userId") {
          return "another-user-456";
        }

        return 10;
      })
    };

    vi.spyOn(Loan, "findByPk").mockResolvedValue(
      mockLoan as unknown as Awaited<ReturnType<typeof Loan.findByPk>>
    );

    const response = await request(app).delete("/api/return-loan/1");

    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("You can only return your own loans");

    expect(User.findOne).not.toHaveBeenCalled();
  });

  it("should return 404 when the user does not exist", async () => {
    const mockLoan = {
      getDataValue: vi.fn((field: string) => {
        const values: Record<string, unknown> = {
          userId: mockFirebaseUid,
          bookId: 10,
          loanDate: new Date("2026-12-01"),
          dueDate: new Date("2026-12-15")
        };

        return values[field];
      })
    };

    vi.spyOn(Loan, "findByPk").mockResolvedValue(
      mockLoan as unknown as Awaited<ReturnType<typeof Loan.findByPk>>
    );

    vi.spyOn(User, "findOne").mockResolvedValue(null);

    const response = await request(app).delete("/api/return-loan/1");

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("User not found");

    expect(ReturnedBook.create).not.toHaveBeenCalled();
  });

  it("should return 400 when returned-book data is invalid", async () => {
    const mockLoan = {
      getDataValue: vi.fn((field: string) => {
        const values: Record<string, unknown> = {
          userId: mockFirebaseUid,
          bookId: 10,
          loanDate: new Date("2026-12-01"),
          dueDate: new Date("2026-12-15")
        };

        return values[field];
      })
    };

    const mockUser = {
      getDataValue: vi.fn(() => undefined)
    };

    vi.spyOn(Loan, "findByPk").mockResolvedValue(
      mockLoan as unknown as Awaited<ReturnType<typeof Loan.findByPk>>
    );

    vi.spyOn(User, "findOne").mockResolvedValue(
      mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
    );

    const response = await request(app).delete("/api/return-loan/1");

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid returned-book data");

    expect(ReturnedBook.create).not.toHaveBeenCalled();
  });

  it("should return 500 when a database operation fails", async () => {
    vi.spyOn(Loan, "findByPk").mockRejectedValue(new Error("Database error"));

    const response = await request(app).delete("/api/return-loan/1");

    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Failed to return book");
  });
});
