
"use client";

import { useState } from "react";
import QRCode from "qrcode";
import {
  QrCode,
  Download,
  Link,
  Type,
  Wifi,
  RefreshCw,
} from "lucide-react";

type QRType = "url" | "text" | "wifi";

export default function QRCodeGeneratorPage() {
  const [type, setType] = useState<QRType>("url");
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [ssid, setSsid] = useState("");
  const [password, setPassword] = useState("");
  const [security, setSecurity] = useState("WPA");
  const [hidden, setHidden] = useState(false);
  const [darkColor, setDarkColor] = useState("#000000");
  const [lightColor, setLightColor] = useState("#ffffff");
  const [qrImage, setQrImage] = useState("");
  const [error, setError] = useState("");

  const generateQR = async () => {
    let value = "";

    if (type === "url") {
      if (!url.trim()) {
        setError("Please enter a website URL.");
        return;
      }
      value = url.trim();
    }

    if (type === "text") {
      if (!text.trim()) {
        setError("Please enter some text.");
        return;
      }
      value = text.trim();
    }

    if (type === "wifi") {
      if (!ssid.trim()) {
        setError("Please enter your Wi-Fi network name.");
        return;
      }

      const escapedSSID = ssid.replace(/([\\;,:"])/g, "\\$1");
      const escapedPassword = password.replace(/([\\;,:"])/g, "\\$1");

      value = `WIFI:T:${security};S:${escapedSSID};P:${escapedPassword};H:${hidden ? "true" : "false"};;`;
    }

    try {
      setError("");

      const image = await QRCode.toDataURL(value, {
        width: 500,
        margin: 2,
        errorCorrectionLevel: "H",
        color: {
          dark: darkColor,
          light: lightColor,
        },
      });

      setQrImage(image);
    } catch {
      setError("Unable to generate QR code. Please try again.");
    }
  };

  const downloadQR = () => {
    if (!qrImage) return;

    const link = document.createElement("a");
    link.href = qrImage;
    link.download = "toolnest-qr-code.png";
    link.click();
  };

  const resetQR = () => {
    setUrl("");
    setText("");
    setSsid("");
    setPassword("");
    setQrImage("");
    setError("");
    setDarkColor("#000000");
    setLightColor("#ffffff");
    setSecurity("WPA");
    setHidden(false);
  };

  const tabs = [
    { id: "url", label: "Website URL", icon: Link },
    { id: "text", label: "Text", icon: Type },
    { id: "wifi", label: "Wi-Fi", icon: Wifi },
  ] as const;

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex rounded-2xl bg-cyan-500/10 p-4 text-cyan-400">
            <QrCode size={36} />
          </div>

          <h1 className="mb-3 text-3xl font-bold md:text-4xl">
            QR Code Generator
          </h1>

          <p className="text-slate-400">
            Create custom QR codes for websites, text and Wi-Fi networks.
          </p>
        </div>

        <div className="grid gap-7 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:grid-cols-2 md:p-8">
          <div>
            <h2 className="mb-5 text-xl font-semibold">Create Your QR Code</h2>

            <div className="mb-6 grid grid-cols-3 gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;

                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setType(tab.id);
                      setQrImage("");
                      setError("");
                    }}
                    className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-sm transition ${
                      type === tab.id
                        ? "border-cyan-400 bg-cyan-400/10 text-cyan-400"
                        : "border-slate-700 text-slate-400 hover:border-slate-500"
                    }`}
                  >
                    <Icon size={22} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {type === "url" && (
              <div className="mb-5">
                <label className="mb-2 block text-sm text-slate-300">
                  Website URL
                </label>
                <input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-cyan-400"
                />
              </div>
            )}

            {type === "text" && (
              <div className="mb-5">
                <label className="mb-2 block text-sm text-slate-300">
                  Your Text
                </label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Enter your message here..."
                  rows={5}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-cyan-400"
                />
              </div>
            )}

            {type === "wifi" && (
              <div className="mb-5 space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Wi-Fi Network Name (SSID)
                  </label>
                  <input
                    value={ssid}
                    onChange={(e) => setSsid(e.target.value)}
                    placeholder="My Wi-Fi"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Wi-Fi Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Security Type
                  </label>
                  <select
                    value={security}
                    onChange={(e) => setSecurity(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 outline-none"
                  >
                    <option value="WPA">WPA / WPA2</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">No Password</option>
                  </select>
                </div>

                <label className="flex items-center gap-2 text-sm text-slate-300">
                  <input
                    type="checkbox"
                    checked={hidden}
                    onChange={(e) => setHidden(e.target.checked)}
                  />
                  Hidden network
                </label>
              </div>
            )}

            <div className="mb-6 grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  QR Color
                </label>
                <input
                  type="color"
                  value={darkColor}
                  onChange={(e) => setDarkColor(e.target.value)}
                  className="h-11 w-full cursor-pointer rounded-lg bg-slate-950"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Background Color
                </label>
                <input
                  type="color"
                  value={lightColor}
                  onChange={(e) => setLightColor(e.target.value)}
                  className="h-11 w-full cursor-pointer rounded-lg bg-slate-950"
                />
              </div>
            </div>

            <button
              onClick={generateQR}
              className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              <QrCode size={19} className="mr-2 inline" />
              Generate QR Code
            </button>

            {error && (
              <p className="mt-4 text-sm text-red-400">{error}</p>
            )}
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-700 bg-slate-950 p-6 text-center">
            <h2 className="mb-5 text-xl font-semibold">Your QR Code</h2>

            {qrImage ? (
              <>
                <div className="rounded-xl bg-white p-4">
                  <img
                    src={qrImage}
                    alt="Generated QR Code"
                    className="h-56 w-56 object-contain"
                  />
                </div>

                <p className="mt-5 text-sm text-green-400">
                  QR Code generated successfully!
                </p>

                <div className="mt-5 flex w-full flex-wrap justify-center gap-3">
                  <button
                    onClick={downloadQR}
                    className="rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-300"
                  >
                    <Download size={18} className="mr-2 inline" />
                    Download PNG
                  </button>

                  <button
                    onClick={resetQR}
                    className="rounded-lg border border-slate-700 px-5 py-3 text-slate-300 hover:bg-slate-800"
                  >
                    <RefreshCw size={17} className="mr-2 inline" />
                    Reset
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center py-12 text-slate-500">
                <QrCode size={90} strokeWidth={1} />
                <p className="mt-5 text-sm">
                  Your QR Code will appear here.
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          QR Codes are generated directly in your browser. Your data is not
          uploaded to our server.
        </p>
      </div>
    </main>
  );
}
