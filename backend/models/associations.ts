import { User } from "./UserSchema.js";
import { Book } from "./BookSchema.js";
import {Loan} from "./LoanSchema.js";
User.hasMany(Book, {
  foreignKey: "userId",
  sourceKey: "firebaseUid",
  as: "books",
  onDelete: "CASCADE",
});

Book.belongsTo(User, {
  foreignKey: "userId",
  targetKey: "firebaseUid",
  as: "user",
});

// User and Loan relationship
User.hasMany(Loan, {
  foreignKey: "userId",
  sourceKey: "firebaseUid",
  as: "loans",
});

Loan.belongsTo(User, {
  foreignKey: "userId",
  targetKey: "firebaseUid",
  as: "user",
});

// Book and Loan relationship
Book.hasMany(Loan, {
  foreignKey: "bookId",
  as: "loans",
});

Loan.belongsTo(Book, {
  foreignKey: "bookId",
  as: "book",
});




