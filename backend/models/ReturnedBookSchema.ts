import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const ReturnedBook = sequelize.define(
  "ReturnedBook",
  {
    bookId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "books",
        key: "id"
      }
    },
    firstname: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    lastname: {
      type: DataTypes.STRING(255),
      allowNull: false
    },

    userId: {
      type: DataTypes.STRING(128),
      allowNull: true,
      references: {
        model: "users",
        key: "firebaseUid"
      },
      onDelete: "SET NULL"
    },
    username: {
      type: DataTypes.STRING(255),
      allowNull: false
    },

    loanDate: {
      type: DataTypes.DATE,
      allowNull: false
    },

    dueDate: {
      type: DataTypes.DATE,
      allowNull: false
    },

    returnedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    }
  },
  {
    tableName: "returned_books",
    timestamps: true,
    underscored: true
  }
);
