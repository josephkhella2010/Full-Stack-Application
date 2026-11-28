
import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Loan = sequelize.define(
  "Loan",
  {
    bookId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "books",
        key: "id",
      },
    },
    userId: {
      type: DataTypes.STRING(128),
      allowNull: false,
      references: {
        model: "users",
        key: "firebaseUid",
      },
    },
    loanDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    returnedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: null,
    },
    status: {
      type: DataTypes.ENUM("active", "returned"),
      allowNull: false,
      defaultValue: "active",
    },
  },
  {
    tableName: "loans",
    timestamps: true,
    underscored: true,
  },
);
