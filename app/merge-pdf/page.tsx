
"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";

export default function MergePDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleFiles(selectedFiles: FileList | null) {
    if (!selectedFiles) return;

    const pdfFiles = Array.from(selectedFiles).filter(
      (file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
    );

    if (pdfFiles.length < 2) {
      alert("Please select at least 2 PDF files.");
      return;
    }

    setFiles(pdfFiles);
    setMessage("");
  }

  async function mergePDFs() {
    if (files.length < 2) return;

    setLoading(true);
    setMessage("");

    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const bytes = await file.arrayBuffer();
        const pdf = await PDFDocument.load(bytes);

        const pages = await mergedPdf.copyPages(
          pdf,
          pdf.getPageIndices()
        );

        pages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedBytes = await mergedPdf.save();
      const blob = new Blob([mergedBytes], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "ToolNest-Merged.pdf";
      link.click();

      URL.revokeObjectURL(url);
      setMessage("PDF files merged and downloaded successfully!");
    } catch {
      setMessage("Merge failed. Please check your PDF files.");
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
          <h1 className="text-4xl font-bold">Merge PDF</h1>
          <p className="mt-4 text-gray-400">
            Combine multiple PDF files into one document.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
          <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-cyan-400/40 p-10 text-center">
            <span className="text-4xl">📚</span>
            <span className="mt-4 font-semibold">
              Select PDF Files
            </span>
            <span className="mt-2 text-sm text-gray-400">
              Select at least 2 PDF documents
            </span>

            <input
              type="file"
              accept=".pdf,application/pdf"
              multiple
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
          </label>

          {files.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-3 font-semibold">
                Selected PDFs ({files.length})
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
                onClick={mergePDFs}
                disabled={loading}
                className="mt-6 w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
              >
                {loading ? "Merging PDFs..." : "Merge PDF Files"}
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
          Your PDF files are processed directly in your browser.
        </p>
      </div>
    </main>
  );
}
