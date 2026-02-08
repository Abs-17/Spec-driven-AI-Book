import os
from langchain_community.document_loaders import TextLoader
from pathlib import Path
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings

from langchain_community.vectorstores import Chroma

# Paths
DATA_PATH = "data/docs"
DB_PATH = "vector_db"

print("Loading documents...")
documents = []

for path in Path(DATA_PATH).rglob("*.md"):
    loader = TextLoader(str(path), encoding="utf-8")
    documents.extend(loader.load())

print(f"Loaded {len(documents)} documents")

print("Splitting documents into chunks...")
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=800,
    chunk_overlap=100
)
chunks = text_splitter.split_documents(documents)

print(f"Created {len(chunks)} chunks")

print("Creating embeddings (CPU)...")
embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2",
    model_kwargs={"device": "cpu"}
)


print("Building vector database...")
vectorstore = Chroma.from_documents(
    documents=chunks,
    embedding=embedding_model,
    persist_directory=DB_PATH
)

vectorstore.persist()

print("✅ Vector database created successfully!")

