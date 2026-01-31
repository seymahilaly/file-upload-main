"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setImageUrl(data.url);
      } else {
        alert("Yükleme başarısız: " + data.error);
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Bir hata oluştu.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md flex flex-col items-center space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">Dosya Yükle</h1>

        <div className="w-full">
          <label className="block w-full cursor-pointer bg-blue-50 border-2 border-dashed border-blue-200 rounded-lg p-6 text-center hover:bg-blue-100 transition duration-300">
            <span className="text-blue-600 font-medium">{file ? file.name : "Dosya Seç"}</span>
            <input
              type="file"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
        </div>

        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition duration-300 ${!file || uploading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-500/50"
            }`}
        >
          {uploading ? "Yükleniyor..." : "Yükle"}
        </button>

        {imageUrl && (
          <div className="w-full text-center space-y-4 animate-fade-in">
            <p className="text-green-600 font-bold text-lg">Başarılı!</p>
            <div className="rounded-lg overflow-hidden shadow-md border border-gray-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt="Uploaded" className="w-full h-auto object-cover" />
            </div>
            <a
              href={imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline text-sm break-all"
            >
              {imageUrl}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
