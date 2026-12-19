"use client";

import { useState } from "react";
import {
  Search,
  Image as ImageIcon,
  FileImage,
  FileText,
  Files,
  Code2,
  QrCode,
  ArrowRight,
  Zap,
  ShieldCheck,
  Sparkles,
  Menu,
  X,
  Globe,
  CheckCircle2,
} from "lucide-react";

const tools = [
  {
    name: "Image Compressor",
    description:
      "Compress images and reduce file size without unnecessary quality loss.",
    category: "Image Tools",
    icon: ImageIcon,
    href: "/image-compressor",
    tag: "Popular",
  },
  {
    name: "Image Resizer",
    description: "Resize your images to any dimensions in just a few clicks.",
    category: "Image Tools",
    icon: FileImage,
    href: "/image-resizer",
    tag: "Popular",
  },
  {
    name: "JPG to PDF",
    description: "Convert your JPG and PNG images into PDF documents.",
    category: "PDF Tools",
    icon: FileText,
    href: "/jpg-to-pdf",
    tag: "Useful",
  },
  {
    name: "Merge PDF",
    description: "Combine multiple PDF documents into one file easily.",
    category: "PDF Tools",
    icon: Files,
    href: "/merge-pdf",
    tag: "Useful",
  },
  {
    name: "JSON Formatter",
    description: "Format, beautify and validate JSON data instantly.",
    category: "Developer Tools",
    icon: Code2,
    href: "/json-formatter",
    tag: "Developer",
  },
  {
    name: "PDF to JPG",
    description: "Convert PDF pages into high-quality JPG images instantly.",
    category: "PDF Tools",
    icon: FileImage,
    href: "/pdf-to-jpg",
    tag: "New",
  },
  {
    name: "QR Code Generator",
    description:
      "Generate custom QR codes for websites, text and Wi-Fi networks.",
    category: "Other Tools",
    icon: QrCode,
    href: "/qr-code-generator",
    tag: "New",
  },
];

const categories = ["All Tools", "Image Tools", "PDF Tools", "Developer Tools","Other Tools",];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Tools");
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredTools = tools.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(search.toLowerCase()) ||
      tool.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All Tools" || tool.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen overflow-hidden bg-[#080d18] text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#080d18]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-slate-950">
              <Zap size={23} fill="currentColor" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight">
              ToolNest<span className="text-cyan-400">AI</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#tools" className="transition hover:text-cyan-400">
              Explore Tools
            </a>
            <a href="#features" className="transition hover:text-cyan-400">
              Features
            </a>
            <a href="#about" className="transition hover:text-cyan-400">
              About Us
            </a>
          </nav>

          <a
            href="#tools"
            className="hidden rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 md:block"
          >
            Explore Tools <ArrowRight size={16} className="ml-2 inline" />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 p-2 md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="space-y-4 border-t border-white/10 px-6 py-5 md:hidden">
            <a
              onClick={() => setMenuOpen(false)}
              href="#tools"
              className="block text-gray-300"
            >
              Explore Tools
            </a>
            <a
              onClick={() => setMenuOpen(false)}
              href="#features"
              className="block text-gray-300"
            >
              Features
            </a>
            <a
              onClick={() => setMenuOpen(false)}
              href="#about"
              className="block text-gray-300"
            >
              About Us
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative px-5 pb-20 pt-24 text-center sm:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2 text-sm text-cyan-300">
            <Sparkles size={15} />
            Your Everyday Digital Toolkit
          </div>

          <h1 className="mt-9 text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Everything You Need.
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              One Powerful Platform.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Discover powerful free online tools to compress images, manage PDFs
            and simplify your everyday digital tasks.
          </p>

          <div className="mx-auto mt-10 flex max-w-2xl items-center rounded-2xl border border-white/10 bg-[#111b2c] p-2 shadow-2xl shadow-cyan-950/20">
            <Search className="ml-3 text-gray-500" size={22} />

            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                document
                  .getElementById("tools")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              placeholder="Search for your favourite tool..."
              className="w-full bg-transparent px-4 py-3 text-sm outline-none placeholder:text-gray-500 sm:text-base"
            />

            <a
              href="#tools"
              className="hidden rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 sm:block"
            >
              Search
            </a>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-5 text-xs text-gray-400 sm:text-sm">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-cyan-400" /> Easy to use
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-cyan-400" /> Browser-based
              processing
            </span>
            <span className="flex items-center gap-2">
              <Zap size={15} className="text-cyan-400" /> Fast and convenient
            </span>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section id="tools" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Our Collection
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Explore Our Tools
            </h2>
            <p className="mt-3 text-gray-400">
              Everything you need, conveniently available in one place.
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {filteredTools.length} tools available
          </span>
        </div>

        {/* CATEGORIES */}
        <div className="mb-9 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                category === item
                  ? "bg-cyan-400 text-slate-950"
                  : "border border-white/10 bg-white/[0.03] text-gray-400 hover:border-cyan-400/50 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* TOOL CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => {
            const Icon = tool.icon;

            return (
              <a
                key={tool.name}
                href={tool.href}
                className="group rounded-2xl border border-white/[0.08] bg-[#101827] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-[#142237]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.08] text-cyan-400 transition group-hover:bg-cyan-400 group-hover:text-slate-950">
                    <Icon size={27} />
                  </div>

                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                    {tool.tag}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold transition group-hover:text-cyan-300">
                  {tool.name}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-7 text-gray-400">
                  {tool.description}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs text-gray-500">{tool.category}</span>
                  <span className="flex items-center gap-2 text-sm font-semibold text-cyan-400">
                    Use Tool{" "}
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {filteredTools.length === 0 && (
          <div className="rounded-2xl border border-white/10 py-16 text-center">
            <Search className="mx-auto text-gray-500" size={35} />
            <h3 className="mt-4 text-lg font-bold">No tools found</h3>
            <p className="mt-2 text-sm text-gray-500">
              Try searching with another keyword.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All Tools");
              }}
              className="mt-5 text-sm font-semibold text-cyan-400"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="border-y border-white/[0.07] bg-[#0c1422] px-5 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Why ToolNest AI
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Simple Tools. Better Productivity.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "Simple & Fast",
                desc: "Easy-to-use tools designed to help you finish everyday tasks quickly.",
              },
              {
                icon: ShieldCheck,
                title: "Browser Processing",
                desc: "Our current tools process files directly in your browser without uploading them to our server.",
              },
              {
                icon: Globe,
                title: "Accessible Anywhere",
                desc: "Use ToolNest AI from your computer, tablet or mobile browser.",
              },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-400">
                    <Icon size={30} />
                  </div>
                  <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-gray-400">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="about" className="px-5 py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 border-b border-white/10 pb-10 sm:flex-row">
          <div>
            <a href="/" className="text-2xl font-extrabold">
              ToolNest<span className="text-cyan-400">AI</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-7 text-gray-500">
              Your everyday digital toolkit. Useful online tools designed to
              make work simpler.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <a href="#tools" className="block hover:text-cyan-400">
                Explore Tools
              </a>
              <a href="#features" className="block hover:text-cyan-400">
                Features
              </a>
              <a href="#about" className="block hover:text-cyan-400">
                About Us
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 pt-7 text-xs text-gray-500 sm:flex-row">
          <p>© 2026 ToolNest AI. All rights reserved.</p>
          <p>Made for a simpler digital experience.</p>
        </div>
      </footer>
    </main>
  );
}
