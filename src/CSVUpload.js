import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function CSVUpload() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage("⚠️ Please select a CSV file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("https://edutrack-backend-pkbq.onrender.com/predict_csv", formData, {
  responseType: "blob",
});


      if (response.data.download_url) {
        // Create a link to download the new file
        const link = document.createElement("a");
        link.href = response.data.download_url;
        link.setAttribute("download", "predicted_output.csv");
        document.body.appendChild(link);
        link.click();
      }

      setMessage(response.data.message || "✅ File processed successfully!");
    } catch (err) {
      console.error(err);
      setMessage("❌ Error uploading file.");
    }
  };

  return (
    <div className="csv-upload">
      <h2>📁 Upload Student Data (CSV)</h2>
      <form onSubmit={handleUpload}>
        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="csv-input"
        />
        <button type="submit" className="csv-btn">
          Upload & Predict
        </button>
      </form>
      <p className="csv-message">{message}</p>
    </div>
  );
}

export default CSVUpload;
