
"use client";

import { useState } from "react";
import { Upload, Download, FileImage, X } from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function PdfToJpgPage() {
  const [file, setFile] = useState<File | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Please select a valid PDF file.");
      return;
    }

    setFile(selectedFile);
    setImages([]);
    setError("");
  };

  const convertPdf = async () => {
    if (!file) return;

    setLoading(true);
    setError("");
    setImages([]);

    try {
      const data = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data }).promise;
      const convertedImages: string[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2 });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) throw new Error("Canvas is not supported.");

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({
          canvas,
          canvasContext: context,
          viewport,
        }).promise;

        convertedImages.push(canvas.toDataURL("image/jpeg", 0.92));
      }

      setImages(convertedImages);
    } catch {
      setError("Unable to convert this PDF. Please try another file.");
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = (image: string, index: number) => {
    const link = document.createElement("a");
    link.href = image;
    link.download = `page-${index + 1}.jpg`;
    link.click();
  };

  const downloadAll = () => {
    images.forEach((image, index) => {
      setTimeout(() => downloadImage(image, index), index * 300);
    });
  };

  const reset = () => {
    setFile(null);
    setImages([]);
    setError("");
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex rounded-2xl bg-cyan-500/10 p-4 text-cyan-400">
            <FileImage size={34} />
          </div>
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">
            PDF to JPG Converter
          </h1>
          <p className="text-slate-400">
            Convert every PDF page into a high-quality JPG image.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 md:p-10">
          {!file ? (
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 px-5 py-16 text-center transition hover:border-cyan-400">
              <Upload size={40} className="mb-4 text-cyan-400" />
              <span className="mb-2 text-lg font-semibold">
                Choose a PDF file
              </span>
              <span className="text-sm text-slate-400">
                Click here to upload your PDF
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </label>
          ) : (
            <div className="flex flex-col items-center gap-4 text-center">
              <FileImage size={40} className="text-cyan-400" />
              <p className="break-all font-medium">{file.name}</p>
              <p className="text-sm text-slate-400">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={convertPdf}
                  disabled={loading}
                  className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-50"
                >
                  {loading ? "Converting..." : "Convert to JPG"}
                </button>
                <button
                  onClick={reset}
                  className="rounded-lg border border-slate-700 px-5 py-3 text-slate-300 hover:bg-slate-800"
                >
                  <X size={18} className="inline" /> Remove
                </button>
              </div>
            </div>
          )}

          {error && (
            <p className="mt-5 text-center text-sm text-red-400">{error}</p>
          )}

          {images.length > 0 && (
            <div className="mt-10 border-t border-slate-800 pt-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">
                  Converted Pages ({images.length})
                </h2>
                <button
                  onClick={downloadAll}
                  className="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  <Download size={17} className="mr-2 inline" />
                  Download All
                </button>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950 p-3"
                  >
                    <img
                      src={image}
                      alt={`PDF page ${index + 1}`}
                      className="mb-3 max-h-80 w-full rounded-lg bg-white object-contain"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm text-slate-300">
                        Page {index + 1}
                      </span>
                      <button
                        onClick={() => downloadImage(image, index)}
                        className="rounded-lg bg-slate-800 px-3 py-2 text-sm hover:bg-slate-700"
                      >
                        <Download size={15} className="mr-1 inline" />
                        JPG
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Your PDF is processed directly in your browser. No upload to our server.
        </p>
      </div>
    </main>
  );
}
