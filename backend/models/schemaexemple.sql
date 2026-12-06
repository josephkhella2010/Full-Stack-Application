
-- =====================================================
-- LIBRARY MANAGEMENT SYSTEM
-- Database Schema Documentation
-- File: schemaexemple.sql
-- Database: project_db
-- PostgreSQL
-- =====================================================


-- =====================================================
-- 1. USERS TABLE
-- =====================================================

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    firebase_uid VARCHAR(128) UNIQUE NOT NULL,
    firstname VARCHAR(255) NOT NULL,
    lastname VARCHAR(255) NOT NULL,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- get all users
-- =====================================================

SELECT * FROM public.users
ORDER BY id ASC;

-- =====================================================
-- 2. BOOKS TABLE
-- =====================================================

CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    description TEXT,
    imgs TEXT[] NOT NULL DEFAULT '{}',
    user_id VARCHAR(128),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_books_user
        FOREIGN KEY (user_id)
        REFERENCES users(firebase_uid)
        ON DELETE CASCADE
);

-- =====================================================
-- get all  books
-- =====================================================

SELECT * FROM public.books
ORDER BY id ASC 

-- =====================================================
-- 3. bookUsers TABLE
-- =====================================================

CREATE TABLE IF NOT EXISTS public.user_books (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(128) NOT NULL,
    book_id INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, book_id),
    FOREIGN KEY (user_id)
        REFERENCES public.users ("firebaseUid")
        ON DELETE CASCADE,
    FOREIGN KEY (book_id)
        REFERENCES public.books (id)
        ON DELETE CASCADE
);

-- =====================================================
-- get all  bookUsers
-- =====================================================
SELECT * FROM public.user_books
ORDER BY id ASC 

-- =====================================================
-- 4. LOANS TABLE
-- =====================================================

CREATE TABLE loans (
    id SERIAL PRIMARY KEY,

    book_id INTEGER NOT NULL,
    user_id VARCHAR(128) NOT NULL,

    loan_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    due_date TIMESTAMP WITH TIME ZONE NOT NULL,
    returned_at TIMESTAMP WITH TIME ZONE DEFAULT NULL,

    status VARCHAR(50) NOT NULL DEFAULT 'active',

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_loans_book
        FOREIGN KEY (book_id)
        REFERENCES books(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_loans_user
        FOREIGN KEY (user_id)
        REFERENCES users(firebase_uid)
        ON DELETE CASCADE
);

-- =====================================================
-- get all  loans
-- =====================================================

SELECT * FROM public.loans
ORDER BY id ASC 

-- =====================================================
-- 5. RETURNED_BOOKS TABLE
-- =====================================================
CREATE TABLE public.returned_books (
    id SERIAL PRIMARY KEY,
    book_id INTEGER NOT NULL,
    user_id VARCHAR(128) NULL,
    loan_date TIMESTAMP WITH TIME ZONE NOT NULL,
    due_date TIMESTAMP WITH TIME ZONE NOT NULL,
    returned_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_returned_books_book
        FOREIGN KEY (book_id)
        REFERENCES public.books(id)
        ON DELETE RESTRICT,
    CONSTRAINT fk_returned_books_user
        FOREIGN KEY (user_id)
        REFERENCES public.users("firebaseUid")
        ON DELETE SET NULL
);




-- =====================================================
-- get all returned_books
-- =====================================================

SELECT * FROM public.returned_books
ORDER BY id ASC 


-- =====================================================
-- 5. RELATIONSHIP SUMMARY
-- =====================================================

-- USERS (1) -------- (MANY) BOOKS
-- users.firebase_uid -> books.user_id

-- USERS (1) -------- (MANY) LOANS
-- users.firebase_uid -> loans.user_id

-- BOOKS (1) -------- (MANY) LOANS
-- books.id -> loans.book_id

-- USERS (1) -------- (MANY) RETURNED_BOOKS
-- users.firebase_uid -> returned_books.user_id

-- BOOKS (1) -------- (MANY) RETURNED_BOOKS
-- books.id -> returned_books.book_id


-- =====================================================
-- 6. INDEXES
-- Improve queries that search by user or book
-- =====================================================

