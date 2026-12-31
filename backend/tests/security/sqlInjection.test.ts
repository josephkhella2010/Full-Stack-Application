import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import { app } from "../../server.js";
import { sequelize } from "../../config/database.js";

vi.mock("../../config/firebaseAdmin.js", () => ({
  adminAuth: {
    verifyIdToken: async () => ({ uid: "test-user" }),
    createUser: async () => {
      throw new Error("stop before saving");
    }
  }
}));

const payloads = [
  "administrator'--",
  "' OR 1=1--",
  "' ORDER BY 3--",
  "' UNION SELECT username, password FROM users--"
];

// catches the SQL that Sequelize builds, so no database is needed
const query = vi.spyOn(sequelize, "query");
const sentSql = () => query.mock.calls.map((call) => String(call[0]));

describe("SQL injection payloads from week 9", () => {
  beforeEach(() => {
    query.mockReset();
    query.mockResolvedValue([] as never);
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it.each(payloads)("book search treats %s as text", async (payload) => {
    const res = await request(app)
      .get("/api/books")
      .query({ title: payload })
      .set("Authorization", "Bearer test");

    const escaped = payload.replaceAll("'", "''");

    expect(res.status).toBe(200);
    expect(sentSql()).toHaveLength(1);
    expect(sentSql()[0]).toContain(`ILIKE '%${escaped}%'`);
  });

  it.each(payloads)("register treats username %s as text", async (payload) => {
    await request(app).post("/api/register").send({
      firstname: "test",
      lastname: "test",
      username: payload,
      email: "test@example.com",
      password: "test123"
    });

    const escaped = payload.toLowerCase().replaceAll("'", "''");

    expect(sentSql()[0]).toContain(`LOWER("username") = '${escaped}'`);
  });

  it.each(["sortBy", "dateOrder", "titleOrder"])(
    "%s only accepts allowed values",
    async (field) => {
      const res = await request(app)
        .get("/api/books")
        .query({ [field]: "' ORDER BY 3--" })
        .set("Authorization", "Bearer test");

      expect(res.status).toBe(400);
      expect(query).not.toHaveBeenCalled();
    }
  );

  it("book id must be a number", async () => {
    const res = await request(app)
      .get(`/api/books/${encodeURIComponent("1 OR 1=1--")}`)
      .set("Authorization", "Bearer test");

    expect(res.status).toBe(400);
    expect(query).not.toHaveBeenCalled();
  });

  it("login stops administrator'-- before any query", async () => {
    const res = await request(app)
      .post("/api/login")
      .send({ email: "administrator'--", password: "test" });

    expect(res.status).toBe(400);
    expect(query).not.toHaveBeenCalled();
  });
});
