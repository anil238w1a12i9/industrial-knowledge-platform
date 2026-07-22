import { useRef } from "react";

export default function Sidebar({
  uploaded,
  setFile,
  uploadPDF,
  newDocument,
}) {

  const fileInputRef = useRef();

  return (

    <div className="sidebar">

      <div>

        <h1 className="logo">
          🏭 Industrial AI
        </h1>

        <p className="subtitle">
          Knowledge Intelligence Platform
        </p>

      </div>

      <div className="document-card">

        <h3>Current Document</h3>

        {uploaded ? (

          <div className="document-name">
            📄 {uploaded}
          </div>

        ) : (

          <div className="empty-document">
            No document uploaded
          </div>

        )}

      </div>

      <div className="upload-section">

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          className="upload-btn"
          onClick={uploadPDF}
        >
          ⬆ Upload PDF
        </button>

        <button
          className="clear-btn"
          onClick={newDocument}
        >
          🗑 New Document
        </button>

      </div>

      <div className="tips">

        <h3>💡 Tips</h3>

        <ul>

          <li>Upload any PDF</li>

          <li>Ask questions naturally</li>

          <li>AI answers only from the uploaded document</li>

          <li>Supports manuals, reports, SOPs and certificates</li>

        </ul>

      </div>

    </div>

  );

}