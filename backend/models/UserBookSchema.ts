import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const UserBook = sequelize.define(
  "UserBook",
  {
    userId: {
      type: DataTypes.STRING(128),
      allowNull: false,
      references: {
        model: "users",
        key: "firebaseUid"
      },
      onDelete: "CASCADE"
    },

    bookId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "books",
        key: "id"
      },
      onDelete: "CASCADE"
    }
  },
  {
    tableName: "user_books",
    timestamps: true,
    underscored: true,
    indexes: [
      {
        unique: true,
        fields: ["user_id", "book_id"]
      }
    ]
  }
);
