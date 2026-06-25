# Spec-Driven AI Book

An end-to-end AI pipeline that generates a structured, publication-ready book using LLMs — then makes it searchable through a RAG (Retrieval Augmented Generation) system with a FastAPI backend and Docusaurus frontend.

---

## What this project does

1. **Content generation** — Multi-stage LLM prompt workflows generate long-form structured book content across chapters, maintaining consistency throughout
2. **Ingestion pipeline** — Book content is chunked, embedded using Sentence Transformers, and stored in ChromaDB as a vector database
3. **RAG backend** — FastAPI server handles semantic search queries against the embedded content using LangChain
4. **Published website** — Full Docusaurus site renders the book in a clean, navigable format with blog and docs sections

---

## Architecture

```
LLM Prompt Workflow
       ↓
  Generated Content (MDX/Markdown)
       ↓
  ingest.py → Sentence Transformers → ChromaDB (Vector DB)
       ↓
  app.py → FastAPI → Semantic Search API
       ↓
  Docusaurus Frontend (docs/ + blog/ + src/)
```

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| LLM workflow | Prompt engineering, multi-stage chains |
| Embeddings | Sentence Transformers (`sentence-transformers==2.2.2`) |
| Vector DB | ChromaDB |
| Document processing | LangChain, LangChain Community, LangChain Text Splitters |
| Backend API | FastAPI + Uvicorn |
| Frontend | Docusaurus (JavaScript/MDX) |
| ML runtime | PyTorch (CPU) |

---

## Key files

| File | Purpose |
|------|---------|
| `ingest.py` | Loads book content, chunks it, generates embeddings, stores in ChromaDB |
| `app.py` | FastAPI server exposing semantic search endpoint |
| `chroma.sqlite3` | Persisted ChromaDB vector store |
| `docs/` | Book chapters rendered as Docusaurus documentation |
| `blog/` | Blog section of the published site |
| `requirements.txt` | Python dependencies |

---

## What I learned

- Designing multi-stage LLM prompt chains that maintain long-context consistency across chapters
- Building a full RAG pipeline from scratch: ingestion → embedding → retrieval
- Using ChromaDB as a persistent vector store
- Exposing AI functionality through a REST API with FastAPI
- Publishing structured AI-generated content as a proper documentation website

---

## Local setup

```bash
# Install Python dependencies
pip install -r requirements.txt

# Run ingestion pipeline
python ingest.py

# Start FastAPI backend
uvicorn app:app --reload

# Install and start Docusaurus frontend
yarn
yarn start
```
