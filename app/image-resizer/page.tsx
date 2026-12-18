
"use client";

import { useState } from "react";

export default function ImageResizer() {
  const [preview, setPreview] = useState("");
  const [fileName, setFileName] = useState("resized-image");
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  function uploadImage(file: File | undefined) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      setPreview(url);
      setWidth(image.width);
      setHeight(image.height);
      setFileName(file.name.replace(/\.[^/.]+$/, ""));
      setResult("");
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      alert("Could not load this image.");
    };

    image.src = url;
  }

  function resizeImage() {
    if (!preview || width < 1 || height < 1) {
      alert("Please enter valid dimensions.");
      return;
    }

    setLoading(true);

    const image = new Image();
    image.src = preview;

    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const context = canvas.getContext("2d");

      if (!context) {
        setLoading(false);
        alert("Unable to resize image.");
        return;
      }

      context.drawImage(image, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setLoading(false);
            alert("Image resizing failed.");
            return;
          }

          setResult(URL.createObjectURL(blob));
          setLoading(false);
        },
        "image/jpeg",
        0.92
      );
    };

    image.onerror = () => {
      setLoading(false);
      alert("Could not load image.");
    };
  }

  return (
    <main className="min-h-screen bg-[#080d18] px-5 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-cyan-400">
          ← Back to ToolNest AI
        </a>

        <div className="py-10 text-center">
          <h1 className="text-4xl font-bold">Image Resizer</h1>
          <p className="mt-4 text-gray-400">
            Resize your images to any dimensions easily.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
          <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-cyan-400/40 p-10 text-center">
            <span className="text-4xl">📁</span>
            <span className="mt-4 font-semibold">
              Upload Your Image
            </span>
            <span className="mt-2 text-sm text-gray-400">
              Select an image from your device
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => uploadImage(e.target.files?.[0])}
            />
          </label>

          {preview && (
            <div className="mt-8">
              <h2 className="mb-3 font-semibold">Image Preview</h2>
              <img
                src={preview}
                alt="Original preview"
                className="max-h-72 w-full rounded-xl bg-black/20 object-contain"
              />

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Width (px)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={width}
                    onChange={(e) => {
                      setWidth(Number(e.target.value));
                      setResult("");
                    }}
                    className="w-full rounded-lg border border-white/10 bg-[#080d18] p-3 outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-400">
                    Height (px)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={height}
                    onChange={(e) => {
                      setHeight(Number(e.target.value));
                      setResult("");
                    }}
                    className="w-full rounded-lg border border-white/10 bg-[#080d18] p-3 outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <button
                onClick={resizeImage}
                disabled={loading}
                className="mt-6 w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
              >
                {loading ? "Resizing..." : "Resize Image"}
              </button>
            </div>
          )}

          {result && (
            <div className="mt-8 rounded-xl border border-green-400/30 bg-green-400/5 p-5">
              <h2 className="font-bold text-green-400">
                Image Resized Successfully!
              </h2>

              <img
                src={result}
                alt="Resized image"
                className="mt-4 max-h-72 w-full rounded-xl object-contain"
              />

              <p className="mt-3 text-center text-sm text-gray-400">
                New dimensions: {width} × {height} px
              </p>

              <a
                href={result}
                download={`${fileName}-resized.jpg`}
                className="mt-5 block rounded-xl bg-green-500 py-3 text-center font-bold text-white hover:bg-green-400"
              >
                Download Resized Image
              </a>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Your images are processed directly in your browser.
        </p>
      </div>
    </main>
  );
}
