
"use client";

import { useState } from "react";

export default function JsonFormatter() {
  const [json, setJson] = useState("");
  const [formatted, setFormatted] = useState("");
  const [message, setMessage] = useState("");
  const [valid, setValid] = useState(false);

  function formatJSON() {
    try {
      const parsed = JSON.parse(json);
      const result = JSON.stringify(parsed, null, 2);

      setFormatted(result);
      setMessage("Valid JSON! Successfully formatted.");
      setValid(true);
    } catch (error) {
      setFormatted("");
      setMessage(
        error instanceof Error ? error.message : "Invalid JSON."
      );
      setValid(false);
    }
  }

  async function copyJSON() {
    try {
      await navigator.clipboard.writeText(formatted);
      setMessage("Formatted JSON copied successfully!");
    } catch {
      setMessage("Copy failed. Please copy the text manually.");
    }
  }

  function clearJSON() {
    setJson("");
    setFormatted("");
    setMessage("");
    setValid(false);
  }

  return (
    <main className="min-h-screen bg-[#080d18] px-5 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="text-cyan-400">
          ← Back to ToolNest AI
        </a>

        <div className="py-10 text-center">
          <h1 className="text-4xl font-bold">
            JSON Formatter & Validator
          </h1>
          <p className="mt-4 text-gray-400">
            Format, beautify and validate your JSON data instantly.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
          <label className="mb-3 block font-semibold">
            Enter Your JSON
          </label>

          <textarea
            value={json}
            onChange={(e) => setJson(e.target.value)}
            placeholder={'Paste your JSON here...\n\n{"name":"ToolNest","type":"Online Tools"}'}
            spellCheck={false}
            className="min-h-64 w-full rounded-xl border border-white/10 bg-[#080d18] p-4 font-mono text-sm text-cyan-300 outline-none focus:border-cyan-400"
          />

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={formatJSON}
              disabled={!json.trim()}
              className="rounded-lg bg-cyan-400 px-6 py-3 font-bold text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
            >
              Format & Validate
            </button>

            <button
              onClick={clearJSON}
              className="rounded-lg border border-white/10 px-6 py-3 text-gray-300 hover:bg-white/5"
            >
              Clear
            </button>
          </div>

          {message && (
            <p
              className={`mt-5 text-sm ${
                valid ? "text-green-400" : "text-red-400"
              }`}
            >
              {message}
            </p>
          )}

          {formatted && (
            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="font-semibold">Formatted JSON</h2>

                <button
                  onClick={copyJSON}
                  className="rounded-lg border border-cyan-400/30 px-4 py-2 text-sm text-cyan-400 hover:bg-cyan-400/10"
                >
                  Copy JSON
                </button>
              </div>

              <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-white/10 bg-[#080d18] p-5 font-mono text-sm text-green-300">
                {formatted}
              </pre>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Your JSON data is processed locally in your browser.
        </p>
      </div>
    </main>
  );
}
