
"use client";

import { useState } from "react";

export default function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [quality, setQuality] = useState(70);
  const [compressed, setCompressed] = useState("");
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [loading, setLoading] = useState(false);

  function handleFile(selected: File | undefined) {
    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setOriginalSize(selected.size);
    setCompressed("");
    setCompressedSize(0);
  }

  function compressImage() {
    if (!file) return;

    setLoading(true);

    const image = new Image();
    image.src = preview;

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;

      const context = canvas.getContext("2d");

      if (!context) {
        setLoading(false);
        alert("Could not process this image.");
        return;
      }

      context.drawImage(image, 0, 0);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setLoading(false);
            alert("Compression failed. Try another image.");
            return;
          }

          const url = URL.createObjectURL(blob);
          setCompressed(url);
          setCompressedSize(blob.size);
          setLoading(false);
        },
        "image/jpeg",
        quality / 100
      );
    };

    image.onerror = () => {
      setLoading(false);
      alert("Could not load this image.");
    };
  }

  function formatSize(bytes: number) {
    return (bytes / 1024).toFixed(2) + " KB";
  }

  const saved =
    originalSize > 0 && compressedSize > 0
      ? Math.max(0, ((originalSize - compressedSize) / originalSize) * 100)
      : 0;

  return (
    <main className="min-h-screen bg-[#080d18] px-5 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-cyan-400 hover:text-cyan-300">
          ← Back to ToolNest AI
        </a>

        <div className="py-10 text-center">
          <h1 className="text-4xl font-bold">
            Image Compressor
          </h1>
          <p className="mt-4 text-gray-400">
            Compress your images online quickly and easily.
            Your images are processed in your browser.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
          <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-cyan-400/40 p-10 text-center hover:bg-cyan-400/5">
            <span className="text-4xl">📁</span>
            <span className="mt-4 font-semibold">
              Click to upload an image
            </span>
            <span className="mt-2 text-sm text-gray-400">
              JPG, PNG, WebP and other browser-supported images
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </label>

          {preview && (
            <div className="mt-8">
              <h2 className="mb-3 font-semibold">Image Preview</h2>
              <img
                src={preview}
                alt="Original image preview"
                className="max-h-72 w-full rounded-xl bg-black/20 object-contain"
              />

              <div className="mt-6">
                <div className="flex justify-between">
                  <label className="font-medium">Image Quality</label>
                  <span className="text-cyan-400">{quality}%</span>
                </div>

                <input
                  type="range"
                  min="10"
                  max="100"
                  value={quality}
                  onChange={(e) => {
                    setQuality(Number(e.target.value));
                    setCompressed("");
                  }}
                  className="mt-4 w-full accent-cyan-400"
                />

                <div className="flex justify-between text-xs text-gray-500">
                  <span>Smaller file</span>
                  <span>Higher quality</span>
                </div>
              </div>

              <button
                onClick={compressImage}
                disabled={loading}
                className="mt-6 w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
              >
                {loading ? "Compressing..." : "Compress Image"}
              </button>
            </div>
          )}

          {compressed && (
            <div className="mt-8 rounded-xl border border-green-400/30 bg-green-400/5 p-5">
              <h2 className="text-xl font-bold text-green-400">
                Compression Complete!
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                <div className="rounded-lg bg-white/5 p-4">
                  <p className="text-sm text-gray-400">Original Size</p>
                  <p className="mt-2 font-bold">
                    {formatSize(originalSize)}
                  </p>
                </div>

                <div className="rounded-lg bg-white/5 p-4">
                  <p className="text-sm text-gray-400">Compressed Size</p>
                  <p className="mt-2 font-bold text-green-400">
                    {formatSize(compressedSize)}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-center text-green-400">
                {saved.toFixed(1)}% size reduction
              </p>

              <a
                href={compressed}
                download={`toolnest-compressed-${file?.name.replace(/\.[^/.]+$/, "") || "image"}.jpg`}
                className="mt-5 block rounded-xl bg-green-500 py-3 text-center font-bold text-white hover:bg-green-400"
              >
                Download Compressed Image
              </a>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Your images stay on your device. No upload to our server.
        </p>
      </div>
    </main>
  );
}
