
"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";

export default function JpgToPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleFiles(selectedFiles: FileList | null) {
    if (!selectedFiles) return;

    const images = Array.from(selectedFiles).filter((file) =>
      ["image/jpeg", "image/png"].includes(file.type)
    );

    if (images.length === 0) {
      alert("Please select JPG or PNG images.");
      return;
    }

    setFiles(images);
    setMessage("");
  }

  async function convertToPdf() {
    if (files.length === 0) return;

    setLoading(true);
    setMessage("");

    try {
      const pdf = new jsPDF();

      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();

          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });

        const image = new Image();

        await new Promise<void>((resolve, reject) => {
          image.onload = () => resolve();
          image.onerror = reject;
          image.src = dataUrl;
        });

        const pageWidth = 210;
        const pageHeight = 297;
        const margin = 10;

        const ratio = Math.min(
          (pageWidth - margin * 2) / image.width,
          (pageHeight - margin * 2) / image.height
        );

        const imageWidth = image.width * ratio;
        const imageHeight = image.height * ratio;

        if (i > 0) pdf.addPage();

        pdf.addImage(
          dataUrl,
          "JPEG",
          (pageWidth - imageWidth) / 2,
          (pageHeight - imageHeight) / 2,
          imageWidth,
          imageHeight
        );
      }

      pdf.save("ToolNest-Images.pdf");
      setMessage("Your PDF has been downloaded successfully!");
    } catch {
      setMessage("Conversion failed. Please try different images.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080d18] px-5 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-cyan-400">
          ← Back to ToolNest AI
        </a>

        <div className="py-10 text-center">
          <h1 className="text-4xl font-bold">JPG to PDF Converter</h1>
          <p className="mt-4 text-gray-400">
            Convert multiple images into one PDF document.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
          <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-cyan-400/40 p-10 text-center">
            <span className="text-4xl">📄</span>
            <span className="mt-4 font-semibold">
              Select JPG or PNG Images
            </span>
            <span className="mt-2 text-sm text-gray-400">
              You can select multiple images
            </span>

            <input
              type="file"
              accept="image/jpeg,image/png"
              multiple
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </label>

          {files.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-3 font-semibold">
                Selected Images ({files.length})
              </h2>

              <div className="space-y-2">
                {files.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="rounded-lg bg-white/5 p-3 text-sm text-gray-300"
                  >
                    {index + 1}. {file.name}
                  </div>
                ))}
              </div>

              <button
                onClick={convertToPdf}
                disabled={loading}
                className="mt-6 w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
              >
                {loading ? "Creating PDF..." : "Convert to PDF"}
              </button>
            </div>
          )}

          {message && (
            <p className="mt-5 text-center text-sm text-green-400">
              {message}
            </p>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Your images are processed directly in your browser.
        </p>
      </div>
    </main>
  );
}
