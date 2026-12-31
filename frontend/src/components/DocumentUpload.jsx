
import { useRef, useState } from "react";
import {
  Upload,
  CheckCircle,
  AlertCircle,
  Loader
} from "lucide-react";

import { uploadDocument } from "../services/documentService";

export default function DocumentUpload({ onUploadSuccess }) {

  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleFileChange(e) {

    const file = e.target.files?.[0];

    if (!file) return;

    // Reset input so the same PDF can be selected again
    e.target.value = "";

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setSuccess(false);
      setMessage("Please select a PDF file.");
      return;
    }

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {

      const result = await uploadDocument(file);

      setSuccess(true);
      setMessage(result.message || "PDF uploaded successfully.");

      if (onUploadSuccess) {
        onUploadSuccess();
      }

    } catch (error) {

      setSuccess(false);

      setMessage(
        error.response?.data?.message ||
        "PDF upload failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="header-upload">

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        hidden
        onChange={handleFileChange}
      />

      <button
        type="button"
        className="header-upload-button"
        disabled={loading}
        onClick={() => fileInputRef.current?.click()}
      >
        {loading
          ? <Loader size={17} className="upload-spinner" />
          : <Upload size={17} />
        }

        {loading ? "Uploading..." : "Upload PDF"}
      </button>

      {message && (
        <div
          className={`header-upload-message ${
            success ? "upload-success" : "upload-error"
          }`}
        >
          {success
            ? <CheckCircle size={15} />
            : <AlertCircle size={15} />
          }

          <span>{message}</span>
        </div>
      )}

    </div>
  );
}
