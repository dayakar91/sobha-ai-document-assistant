
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

export async function uploadDocument(file) {
  const formData = new FormData();

  formData.append("document", file);
  formData.append(
    "document_name",
    file.name.replace(/\.pdf$/i, "")
  );

  const response = await axios.post(
    `${API_URL}/documents/upload`,
    formData
  );

  return response.data;
}
