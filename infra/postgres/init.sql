-- Runs once, when the Postgres volume is first created.
-- Extensions needed by the UniSync schema (tables arrive in Step 2 migrations).
CREATE EXTENSION IF NOT EXISTS vector;    -- pgvector: KnowledgeChunk embeddings (HNSW)
CREATE EXTENSION IF NOT EXISTS pgcrypto;  -- gen_random_uuid() for UUID primary keys
CREATE EXTENSION IF NOT EXISTS citext;    -- case-insensitive email column
