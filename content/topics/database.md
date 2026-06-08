---
id: "database"
title: "Database"
category: "Data"
why_learn: "Backend applications are transient; data is permanent. You must learn relational database management systems (RDBMS) like PostgreSQL or MySQL. Databases teach you how to model real-world domains (1-to-many, many-to-many), write optimized SQL queries, create indexes to speed up searches, and guarantee transactional ACID safety."
prerequisites: ["none"]
pdfUrl: "/pdfs/database.pdf"
depth:
  beginner: "Basic SQL queries (SELECT, INSERT, UPDATE, DELETE), primary keys, and foreign keys."
  intermediate: "JOIN statements, SQL aggregations, schema design, table normalization, and creating indexes."
  advanced: "Transactions (ACID), isolation levels (Read Committed, Serializable), query execution plan analysis, and database pooling."
  expert: "Database sharding, master-replica replication, writing stored procedures, and resolving deadlock locks."
common_mistakes:
  - "Omitting indexes on foreign key columns, causing full-table scans on common table joins."
  - "Performing database queries inside loops (N+1 Query Problem) instead of executing single batch joins."
  - "Using wrong data types (e.g. storing timestamps as string, or storing money values as floats/doubles)."
real_world_usage:
  - "Banking ledgers: Relying on PostgreSQL transactions with Serializable isolation to prevent double spending."
  - "Social Networks: Linking user IDs to posts and comments using relational schema constraints."
  - "Analytics: Querying large database tables with indexes to generate business performance reports."
mini_projects:
  - "Library Management Schema: Design and write a SQL migration script for a library system including books, members, and borrowings, with foreign keys and unique constraints."
  - "Query Optimizer: Write a series of queries on a mock database, analyze their performance using EXPLAIN, and optimize them using composite indexes."
resources:
  - type: "book"
    title: "Designing Data-Intensive Applications by Martin Kleppmann"
    url: "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/"
  - type: "video"
    title: "SQL & Databases Course - freeCodeCamp"
    url: "https://www.youtube.com/watch?v=HXV3zeQKqGY"
---

## Relational Databases (RDBMS)
Relational databases store data in structured tables linked by relationships. Popular options include **PostgreSQL**, **MySQL**, and **SQLite**.

### Key Relational Concepts
1. **Primary Key (PK)**: A unique identifier for every row in a table.
2. **Foreign Key (FK)**: A column linking rows in one table to rows in another, enforcing referential integrity.
3. **Normalization**: Structuring database schemas to reduce data redundancy and improve dependency alignment (1NF, 2NF, 3NF).

---

## Transactional Integrity (ACID)
When writing backend code (e.g., executing banking operations), multiple SQL queries must run as a single atomic unit. RDBMS guarantee this through **ACID**:
- **Atomicity**: Either all operations in the transaction succeed, or all fail (rollback).
- **Consistency**: The database transitions from one valid state to another, respecting all constraints.
- **Isolation**: Concurrent transactions run without interfering with each other.
- **Durability**: Once a transaction is committed, data is written to disk and survives system failures.

---

## Database Indexing
Indexes are special lookup tables that speed up query execution:
- **How it works**: Instead of scanning every row in a table (Full Table Scan), an index (often structured as a **B-Tree**) allows the database engine to find matches in logarithmic time.
- **Trade-off**: Indexes make reads faster but slow down writes (since the index must be updated on every write).
