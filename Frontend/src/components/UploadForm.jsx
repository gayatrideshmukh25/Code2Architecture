import { useState } from "react";
import axios from "axios";

function UploadForm({ setGraph }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a zip file");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("project", file);

      const response = await axios.post(
        "http://localhost:3000/api/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      console.log(response.data);

      if (response.data.graph) {
        setGraph(response.data.graph);
      }

      alert("Repository analyzed successfully!");
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        marginBottom: "20px",
      }}
    >
      <h2>Code-to-Architecture Visualizer</h2>

      <form onSubmit={handleUpload}>
        <input
          type="file"
          accept=".zip"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            marginLeft: "10px",
            padding: "8px 16px",
            cursor: "pointer",
          }}
        >
          {loading ? "Analyzing..." : "Upload Repository"}
        </button>
      </form>
    </div>
  );
}

export default UploadForm;
