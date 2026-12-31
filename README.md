# AI-Assisted Application Conversion – Sobha AI Document Assistant

## Objective

Converted the provided screenshot-based application design into a full-stack AI-powered construction document assistant.

## Conversion Approach

**1. UI Analysis**

Analyzed the reference screenshot and identified the main application components, including the document question input, suggested questions, conversation history, answer section and source references.

**2. Frontend Development**

Implemented the user interface using React.js, including responsive layouts, interactive question suggestions, chat functionality and conversation clearing.

**3. Backend Development**

Implemented REST APIs using Laravel to manage user questions, conversations, messages and communication with the AI service.

**4. GenAI Integration**

Developed a Python FastAPI service using Retrieval-Augmented Generation (RAG).

- Implemented PDF text extraction and document chunking.
- Generated document embeddings using the Ollama embedding model.
- Stored and retrieved document embeddings using ChromaDB.
- Integrated Ollama with the Qwen 2.5 (1.5B) local LLM for context-based answer generation.
- Implemented semantic search to retrieve relevant document content before generating answers.

**5. Database Integration**

Used MySQL to persist conversation history, questions, answers and source references.

**6. Source References**

Implemented document-based responses with document names, page numbers and relevant text excerpts to improve answer traceability.

## AI Tools and Technologies Used

- **Ollama** – Local LLM runtime for running AI models without depending on paid cloud LLM APIs.
- **Qwen 2.5 (1.5B)** – Local LLM used for document-based question answering.
- **nomic-embed-text** – Embedding model used to convert document text and user questions into vector representations.
- **ChromaDB** – Vector database used for storing and retrieving document embeddings.

## Outcome

Developed a screenshot-inspired full-stack construction document assistant using React.js, Laravel, Python FastAPI, MySQL, Ollama and ChromaDB with RAG-based GenAI integration.

The application demonstrates local LLM integration, PDF processing, semantic search and context-aware question answering without requiring paid OpenAI or Azure OpenAI API access.

**Note:** The implementation uses fictional sample construction content for demonstration. Actual approved project documents must be indexed and validated before operational deployment.