/* import { User } from "./UserSchema.js";
import { Book } from "./BookSchema.js";
import { Loan } from "./LoanSchema.js";
import { ReturnedBook } from "./ReturnedBookSchema.js";
User.hasMany(Book, {
  foreignKey: "userId",
  sourceKey: "firebaseUid",
  as: "books",
  onDelete: "CASCADE"
});

Book.belongsTo(User, {
  foreignKey: "userId",
  targetKey: "firebaseUid",
  as: "user"
});

// User and Loan relationship
User.hasMany(Loan, {
  foreignKey: "userId",
  sourceKey: "firebaseUid",
  as: "loans"
});

Loan.belongsTo(User, {
  foreignKey: "userId",
  targetKey: "firebaseUid",
  as: "user"
});

// Book and Loan relationship
Book.hasMany(Loan, {
  foreignKey: "bookId",
  as: "loans"
});

Loan.belongsTo(Book, {
  foreignKey: "bookId",
  as: "book"
});

// returned book and book relationship

User.hasMany(ReturnedBook, {
  foreignKey: "userId",
  sourceKey: "firebaseUid",
  as: "returnedBooks"
});

ReturnedBook.belongsTo(User, {
  foreignKey: "userId",
  targetKey: "firebaseUid",
  as: "user"
});

Book.hasMany(ReturnedBook, {
  foreignKey: "bookId",
  as: "returnedLoans"
});

ReturnedBook.belongsTo(Book, {
  foreignKey: "bookId",
  targetKey: "id",
  as: "book"
});
 */

import { User } from "./UserSchema.js";
import { Book } from "./BookSchema.js";
import { UserBook } from "./UserBookSchema.js";
import { Loan } from "./LoanSchema.js";
import { ReturnedBook } from "./ReturnedBookSchema.js";

// =====================================
// USER AND PERSONAL LIBRARY
// =====================================

User.hasMany(UserBook, {
  foreignKey: "userId",
  sourceKey: "firebaseUid",
  as: "userBooks",
  onDelete: "CASCADE"
});

UserBook.belongsTo(User, {
  foreignKey: "userId",
  targetKey: "firebaseUid",
  as: "user"
});

// =====================================
// BOOK AND PERSONAL LIBRARY
// =====================================

Book.hasMany(UserBook, {
  foreignKey: "bookId",
  as: "userBooks",
  onDelete: "CASCADE"
});

UserBook.belongsTo(Book, {
  foreignKey: "bookId",
  as: "book"
});

// =====================================
// USER AND LOAN
// =====================================

User.hasMany(Loan, {
  foreignKey: "userId",
  sourceKey: "firebaseUid",
  as: "loans"
});

Loan.belongsTo(User, {
  foreignKey: "userId",
  targetKey: "firebaseUid",
  as: "user"
});

// =====================================
// BOOK AND LOAN
// =====================================

Book.hasMany(Loan, {
  foreignKey: "bookId",
  as: "loans"
});

Loan.belongsTo(Book, {
  foreignKey: "bookId",
  targetKey: "id",
  as: "book"
});

// =====================================
// USER AND RETURNED BOOKS
// =====================================

User.hasMany(ReturnedBook, {
  foreignKey: "userId",
  sourceKey: "firebaseUid",
  as: "returnedBooks"
});

ReturnedBook.belongsTo(User, {
  foreignKey: "userId",
  targetKey: "firebaseUid",
  as: "user"
});

// =====================================
// BOOK AND RETURNED BOOKS
// =====================================

Book.hasMany(ReturnedBook, {
  foreignKey: "bookId",
  as: "returnedLoans"
});

ReturnedBook.belongsTo(Book, {
  foreignKey: "bookId",
  targetKey: "id",
  as: "book"
});
