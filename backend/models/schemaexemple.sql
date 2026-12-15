
-- =====================================================
-- LIBRARY MANAGEMENT SYSTEM
-- DATABASE SCHEMA DOCUMENTATION
-- File: schemaexemple.sql
-- Database: project_db
-- PostgreSQL
-- =====================================================


-- =====================================================
-- PART 1: DATABASE TABLES
-- =====================================================


-- =====================================================
-- 1. USERS TABLE
-- =====================================================

CREATE TABLE public.users (
    id SERIAL PRIMARY KEY,
    "firebaseUid" VARCHAR(128) UNIQUE,
    firstname VARCHAR(255) NOT NULL,
    lastname VARCHAR(255) NOT NULL,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Get all users
SELECT * FROM public.users ORDER BY id ASC;


-- =====================================================
-- 2. BOOKS TABLE
-- =====================================================

CREATE TABLE public.books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,
    imgs TEXT[] NOT NULL DEFAULT '{}',
    user_id VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Get all books
SELECT * FROM public.books ORDER BY id ASC;


-- =====================================================
-- 3. USER_BOOKS TABLE
-- =====================================================

CREATE TABLE public.user_books (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(128) NOT NULL,
    book_id INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_user_book UNIQUE (user_id, book_id)
);

-- Get all user books
SELECT * FROM public.user_books ORDER BY id ASC;


-- =====================================================
-- 4. LOANS TABLE
-- =====================================================

CREATE TABLE public.loans (
    id SERIAL PRIMARY KEY,
    book_id INTEGER NOT NULL,
    user_id VARCHAR(128) NOT NULL,
    loan_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    due_date TIMESTAMP WITH TIME ZONE NOT NULL,
    returned_at TIMESTAMP WITH TIME ZONE DEFAULT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Get all loans
SELECT * FROM public.loans ORDER BY id ASC;


-- =====================================================
-- 5. RETURNED_BOOKS TABLE
-- =====================================================

CREATE TABLE public.returned_books (
    id SERIAL PRIMARY KEY,
    book_id INTEGER NOT NULL,
    user_id VARCHAR(128),
    username VARCHAR(255) NOT NULL,
    firstname VARCHAR(255) NOT NULL,
    lastname VARCHAR(255) NOT NULL,
    loan_date TIMESTAMP WITH TIME ZONE NOT NULL,
    due_date TIMESTAMP WITH TIME ZONE NOT NULL,
    returned_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Get all returned books
SELECT * FROM public.returned_books ORDER BY id ASC;


-- =====================================================
-- PART 2: DATABASE RELATIONSHIPS
-- =====================================================


-- =====================================================
-- 1. USERS -> USER_BOOKS
-- ONE-TO-MANY
-- =====================================================

ALTER TABLE public.user_books
ADD CONSTRAINT fk_user_books_user
FOREIGN KEY (user_id)
REFERENCES public.users ("firebaseUid")
ON DELETE CASCADE;


-- =====================================================
-- 2. BOOKS -> USER_BOOKS
-- ONE-TO-MANY
-- =====================================================

ALTER TABLE public.user_books
ADD CONSTRAINT fk_user_books_book
FOREIGN KEY (book_id)
REFERENCES public.books (id)
ON DELETE CASCADE;


-- =====================================================
-- 3. USERS -> BOOKS
-- LEGACY RELATIONSHIP
-- ONE-TO-MANY
-- =====================================================

ALTER TABLE public.books
ADD CONSTRAINT fk_books_user
FOREIGN KEY (user_id)
REFERENCES public.users ("firebaseUid")
ON DELETE CASCADE;


-- =====================================================
-- 4. USERS -> LOANS
-- ONE-TO-MANY
-- =====================================================

ALTER TABLE public.loans
ADD CONSTRAINT fk_loans_user
FOREIGN KEY (user_id)
REFERENCES public.users ("firebaseUid")
ON DELETE CASCADE;


-- =====================================================
-- 5. BOOKS -> LOANS
-- ONE-TO-MANY
-- =====================================================

ALTER TABLE public.loans
ADD CONSTRAINT fk_loans_book
FOREIGN KEY (book_id)
REFERENCES public.books (id)
ON DELETE CASCADE;


-- =====================================================
-- 6. USERS -> RETURNED_BOOKS
-- ONE-TO-MANY
-- =====================================================

ALTER TABLE public.returned_books
ADD CONSTRAINT fk_returned_books_user
FOREIGN KEY (user_id)
REFERENCES public.users ("firebaseUid")
ON DELETE SET NULL;


-- =====================================================
-- 7. BOOKS -> RETURNED_BOOKS
-- ONE-TO-MANY
-- =====================================================

ALTER TABLE public.returned_books
ADD CONSTRAINT fk_returned_books_book
FOREIGN KEY (book_id)
REFERENCES public.books (id)
ON DELETE RESTRICT;


-- =====================================================
-- PART 3: DATABASE INDEXES
-- =====================================================

CREATE INDEX idx_books_title
ON public.books (title);

CREATE INDEX idx_books_author
ON public.books (author);

CREATE INDEX idx_user_books_user_id
ON public.user_books (user_id);

CREATE INDEX idx_user_books_book_id
ON public.user_books (book_id);

CREATE INDEX idx_loans_user_id
ON public.loans (user_id);

CREATE INDEX idx_loans_book_id
ON public.loans (book_id);

CREATE INDEX idx_returned_books_user_id
ON public.returned_books (user_id);

CREATE INDEX idx_returned_books_book_id
ON public.returned_books (book_id);

CREATE INDEX idx_returned_books_returned_at
ON public.returned_books (returned_at);


-- =====================================================
-- PART 4: RELATIONSHIP SUMMARY
-- =====================================================

-- USERS (1) -------- (MANY) USER_BOOKS
-- BOOKS (1) -------- (MANY) USER_BOOKS
-- USERS (MANY) ------ (MANY) BOOKS
-- Through USER_BOOKS

-- USERS (1) -------- (MANY) LOANS
-- BOOKS (1) -------- (MANY) LOANS

-- USERS (1) -------- (MANY) RETURNED_BOOKS
-- BOOKS (1) -------- (MANY) RETURNED_BOOKS

-- USERS (1) -------- (MANY) BOOKS
-- Legacy relationship through books.user_id


-- =====================================================
-- END OF SCHEMA
-- =====================================================
