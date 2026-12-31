import axios from 'axios';

const api = axios.create({ 
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api', timeout: 130000 
});

export const getQuestions = async () => (await api.get('/questions')).data;

export const askQuestion = async (question, conversationId) => (await api.post('/chat', { question, conversation_id: conversationId })).data;

export const clearConversation = async (id) => id ? api.delete(`/conversations/${id}`) : Promise.resolve();

export const getDocuments = async () => (await api.get('/documents')).data;
