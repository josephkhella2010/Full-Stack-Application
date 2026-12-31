# SQL injection

This shows how the Library API handles the payloads from the Week 9 Lesson 1 assignment.

## Why the attacks worked in week 9

The lab app put user input straight into the SQL string:

```sql
SELECT * FROM products WHERE category = '<user input>' AND released = 1
```

With `' OR 1=1--` the quote ends the string and the rest runs as SQL.

## How our app stops it

**Sequelize.** We never write SQL ourselves. All queries go through Sequelize models. For searches Sequelize escapes the value, so `'` becomes `''` and stays inside the string. For inserts and updates it sends the values separately as `$1`, `$2` and so on.

**Zod.** Input is checked before the query. Ids have to be positive numbers. Sorting only accepts fixed values (`date`/`title`, `asc`/`desc`, `az`/`za`), because a column name can't be sent as a parameter like `$1`.

**Firebase.** Passwords are checked by Firebase and not by a SQL query. After login we only look up the user with the id from Firebase.

## Results

| Payload | Where | Result |
| --- | --- | --- |
| `administrator'--` | login email | `400`, not a valid email, no query runs |
| `administrator'--` | book search, register username | treated as text |
| `' OR 1=1--` | book search, register username | treated as text |
| `' UNION SELECT username, password FROM users--` | book search, register username | treated as text |
| `' ORDER BY 3--` | book search, register username | treated as text |
| `' ORDER BY 3--` | `sortBy`, `dateOrder`, `titleOrder` | `400`, no query runs |
| `1 OR 1=1--` | `/api/books/:id` | `400`, no query runs |

This is the SQL for a book search with `' OR 1=1--` (columns shortened):

```sql
SELECT ... FROM "books" AS "Book"
WHERE "Book"."title" ILIKE '%'' OR 1=1--%'
ORDER BY "createdAt" DESC;
```

The whole payload is inside the string, so it only searches for a book with that title.

## Run the tests

```bash
cd backend
npm install
npx vitest run tests/security --reporter=verbose
```

The tests are in `backend/tests/security/sqlInjection.test.ts`. They send the payloads to the real routes and check the SQL that Sequelize builds. Firebase and the database are mocked.

## Limits

The tests cover book search, sorting, book id, register and login. The other routes use the same Sequelize and Zod setup but are not tested with payloads. If someone adds raw SQL with `sequelize.query()` later, it has to use `replacements` or `bind`.
