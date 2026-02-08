from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from langchain.vectorstores import Chroma
from langchain.embeddings import HuggingFaceEmbeddings
from langchain.llms import Ollama
from langchain.chains import RetrievalQA

# ✅ STEP 1: create app FIRST
app = FastAPI()

# ✅ STEP 2: middleware AFTER app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # dev ke liye OK
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- Request schema ----------
class Query(BaseModel):
    question: str

# ---------- Embeddings ----------
embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2",
    model_kwargs={"device": "cpu"}
)

# ---------- Vector DB ----------
vectorstore = Chroma(
    persist_directory="vector_db",
    embedding_function=embedding_model
)

# ---------- LLM ----------
llm = Ollama(model="qwen2.5:7b")

qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    retriever=vectorstore.as_retriever(search_kwargs={"k": 3}),
    return_source_documents=False
)

# ---------- API ----------
@app.post("/chat")
def chat(query: Query):
    result = qa_chain.run(query.question)
    return {"answer": result}

