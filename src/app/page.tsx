"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Download, Filter, Globe2 } from "lucide-react";

type MaterialVariant = {
  id: string;
  series: string;
  category: string;
  color: string;
  texture: string;
  surfaceType: string;
  pattern: string;
  finish: string;
  variantName: string;
  articleNumber?: string;
  characteristics: string[];
  images: {
    label: string;
    src: string;
  }[];
};

type FilterKey = "color" | "texture" | "series" | "surfaceType" | "pattern" | "finish";

const materials: MaterialVariant[] = [
  {
    id: "black-matte-01",
    series: "Black Series",
    category: "Smooth",
    color: "Black",
    texture: "Fine Grain",
    surfaceType: "Smooth",
    pattern: "Plain",
    finish: "Matte",
    variantName: "Black Matte 01",
    articleNumber: "BLK-001",
    characteristics: [
      "Uniform surface appearance",
      "Soft hand-feel for upholstery applications",
      "Suitable for consistent batch presentation",
      "Clean, minimal visual character",
    ],
    images: [
      { label: "Macro texture detail", src: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1600&q=80" },
      { label: "Side light texture", src: "https://images.unsplash.com/photo-1560787313-5dff3307e257?auto=format&fit=crop&w=1600&q=80" },
      { label: "Surface depth view", src: "https://images.unsplash.com/photo-1623577961071-58f4244be2cc?auto=format&fit=crop&w=1600&q=80" },
      { label: "Additional angle", src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1600&q=80" },
    ],
  },
  {
    id: "black-dynamic-02",
    series: "Black Series",
    category: "Dynamic",
    color: "Black",
    texture: "Structured Grain",
    surfaceType: "Embossed",
    pattern: "Micro Grid",
    finish: "Dynamic",
    variantName: "Black Dynamic 02",
    articleNumber: "BLK-002",
    characteristics: [
      "Structured visual texture",
      "Defined surface rhythm",
      "Balanced matte reflection",
      "Suitable for modern product programs",
    ],
    images: [
      { label: "Macro texture detail", src: "https://images.unsplash.com/photo-1616627561839-074385245ff6?auto=format&fit=crop&w=1600&q=80" },
      { label: "Side light texture", src: "https://images.unsplash.com/photo-1611485988300-b7530d4ecb36?auto=format&fit=crop&w=1600&q=80" },
      { label: "Surface depth view", src: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1600&q=80" },
      { label: "Additional angle", src: "https://images.unsplash.com/photo-1505904267569-06f8ff95e3f6?auto=format&fit=crop&w=1600&q=80" },
    ],
  },
  {
    id: "black-alcantara-style-03",
    series: "Black Series",
    category: "Alcantara Style",
    color: "Black",
    texture: "Suede Touch",
    surfaceType: "Microfiber Style",
    pattern: "Plain",
    finish: "Soft Matte",
    variantName: "Black Alcantara Style 03",
    articleNumber: "BLK-003",
    characteristics: [
      "Velvety visual character",
      "Fine and even nap effect",
      "Matte appearance under direct light",
      "Suitable for premium tactile collections",
    ],
    images: [
      { label: "Macro texture detail", src: "https://images.unsplash.com/photo-1617953141905-b27fb1b8be6a?auto=format&fit=crop&w=1600&q=80" },
      { label: "Side light texture", src: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1600&q=80" },
      { label: "Surface depth view", src: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1600&q=80" },
      { label: "Additional angle", src: "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=1600&q=80" },
    ],
  },
  {
    id: "stone-matte-11",
    series: "Stone Series",
    category: "Smooth",
    color: "Gray",
    texture: "Fine Grain",
    surfaceType: "Smooth",
    pattern: "Plain",
    finish: "Matte",
    variantName: "Stone Matte 11",
    articleNumber: "STN-011",
    characteristics: [
      "Neutral tone for broad color matching",
      "Controlled, low-gloss surface",
      "Clean and consistent grain",
      "Designed for coordinated collection sets",
    ],
    images: [
      { label: "Macro texture detail", src: "https://images.unsplash.com/photo-1582582429416-92d7a2f4d4f2?auto=format&fit=crop&w=1600&q=80" },
      { label: "Side light texture", src: "https://images.unsplash.com/photo-1579762593131-b8945254345b?auto=format&fit=crop&w=1600&q=80" },
      { label: "Surface depth view", src: "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80" },
      { label: "Additional angle", src: "https://images.unsplash.com/photo-1516822003754-cca485356ecb?auto=format&fit=crop&w=1600&q=80" },
    ],
  },
  {
    id: "stone-dynamic-12",
    series: "Stone Series",
    category: "Dynamic",
    color: "Gray",
    texture: "Structured Grain",
    surfaceType: "Embossed",
    pattern: "Linear",
    finish: "Dynamic",
    variantName: "Stone Dynamic 12",
    articleNumber: "STN-012",
    characteristics: [
      "Directional line pattern",
      "Moderate texture contrast",
      "Contemporary visual movement",
      "Harmonized with matte companion colors",
    ],
    images: [
      { label: "Macro texture detail", src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80" },
      { label: "Side light texture", src: "https://images.unsplash.com/photo-1464219222984-216ebffaaf85?auto=format&fit=crop&w=1600&q=80" },
      { label: "Surface depth view", src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80" },
      { label: "Additional angle", src: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1600&q=80" },
    ],
  },
  {
    id: "sand-soft-21",
    series: "Natural Series",
    category: "Alcantara Style",
    color: "Others",
    texture: "Suede Touch",
    surfaceType: "Microfiber Style",
    pattern: "Cloud",
    finish: "Soft Matte",
    variantName: "Sand Soft 21",
    articleNumber: "NTR-021",
    characteristics: [
      "Warm neutral expression",
      "Soft, non-gloss visual finish",
      "Fine depth across light angles",
      "Pairs with monochrome and earth palettes",
    ],
    images: [
      { label: "Macro texture detail", src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1600&q=80" },
      { label: "Side light texture", src: "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=80" },
      { label: "Surface depth view", src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80" },
      { label: "Additional angle", src: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1600&q=80" },
    ],
  },
];

const filterDefinitions: { key: FilterKey; label: string; options: string[] }[] = [
  { key: "color", label: "Color", options: ["Black", "Gray", "Others"] },
  { key: "texture", label: "Texture", options: ["Fine Grain", "Structured Grain", "Suede Touch"] },
  { key: "series", label: "Series", options: ["Black Series", "Stone Series", "Natural Series"] },
  { key: "surfaceType", label: "Surface Type", options: ["Smooth", "Embossed", "Microfiber Style"] },
  { key: "pattern", label: "Pattern", options: ["Plain", "Micro Grid", "Linear", "Cloud"] },
  { key: "finish", label: "Finish", options: ["Matte", "Dynamic", "Soft Matte"] },
];

const navLinks = [
  { id: "home", label: "Home" },
  { id: "materials", label: "Materials" },
  { id: "collections", label: "Collections" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  const [activeSeries, setActiveSeries] = useState<string>("Black Series");
  const [activeFilters, setActiveFilters] = useState<Record<FilterKey, string | null>>({
    color: null,
    texture: null,
    series: null,
    surfaceType: null,
    pattern: null,
    finish: null,
  });
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const filteredMaterials = useMemo(() => {
    return materials.filter((variant) => {
      if (variant.series !== activeSeries) return false;

      return (Object.keys(activeFilters) as FilterKey[]).every((key) => {
        const filterValue = activeFilters[key];
        if (!filterValue) return true;
        return variant[key] === filterValue;
      });
    });
  }, [activeFilters, activeSeries]);

  const selectedVariant = useMemo(() => {
    if (!selectedVariantId) return filteredMaterials[0] ?? null;
    return (
      filteredMaterials.find((variant) => variant.id === selectedVariantId) ??
      filteredMaterials[0] ??
      null
    );
  }, [filteredMaterials, selectedVariantId]);

  const setFilter = (key: FilterKey, value: string) => {
    setActiveFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? null : value,
    }));
  };

  const clearFilters = () => {
    setActiveFilters({
      color: null,
      texture: null,
      series: null,
      surfaceType: null,
      pattern: null,
      finish: null,
    });
  };

  return (
    <main className="min-h-screen bg-[#101010] text-[#EAE8E2]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#101010]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-lg font-semibold tracking-tight">Auron Materials</p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C7A36B]">Synthetic Leather Supplier</p>
          </div>
          <nav className="hidden items-center gap-5 text-sm text-white/80 md:flex">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="transition hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(199,163,107,0.2),transparent_35%),radial-gradient(circle_at_90%_0%,rgba(255,255,255,0.08),transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-18 md:py-24">
          <p className="mb-4 text-xs uppercase tracking-[0.26em] text-[#C7A36B]">Digital Material Catalog</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Structured synthetic leather collections for professional material sourcing.
          </h1>
          <p className="mt-5 max-w-2xl text-white/75">
            Browse by series, compare variants, and request samples directly from the catalog. Built for B2B material selection workflows.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#materials" className="inline-flex items-center gap-2 rounded-full bg-[#C7A36B] px-5 py-2.5 text-sm font-medium text-[#101010] transition hover:opacity-90">
              Explore Materials <ArrowRight size={16} />
            </a>
            <a href="#contact" className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition hover:border-white/45">
              Request Information
            </a>
          </div>
        </div>
      </section>

      <section id="materials" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C7A36B]">Materials</p>
            <h2 className="mt-2 text-3xl font-semibold">Series and Variants</h2>
          </div>
          <button
            onClick={clearFilters}
            className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:border-white/50 hover:text-white"
          >
            Clear Filters
          </button>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {["Black Series", "Stone Series", "Natural Series"].map((series) => (
            <button
              key={series}
              onClick={() => {
                setActiveSeries(series);
                setSelectedVariantId(null);
              }}
              className={`rounded-full px-4 py-2 text-sm transition ${
                activeSeries === series
                  ? "bg-[#C7A36B] text-[#101010]"
                  : "border border-white/20 text-white/85 hover:border-white/45"
              }`}
            >
              {series}
            </button>
          ))}
        </div>

        <div className="mb-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6">
          <div className="mb-4 flex items-center gap-2 text-sm text-white/70">
            <Filter size={16} /> Modern Filters
          </div>
          <div className="space-y-4">
            {filterDefinitions.map((definition) => (
              <div key={definition.key}>
                <p className="mb-2 text-sm text-white/70">{definition.label}</p>
                <div className="flex flex-wrap gap-2">
                  {definition.options.map((option) => {
                    const isActive = activeFilters[definition.key] === option;
                    return (
                      <button
                        key={option}
                        onClick={() => setFilter(definition.key, option)}
                        className={`rounded-full px-3 py-1.5 text-xs transition ${
                          isActive
                            ? "bg-white text-[#101010]"
                            : "border border-white/20 text-white/80 hover:border-white/45"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm text-white/70">{activeSeries} Variants</p>
              <p className="text-sm text-white/60">{filteredMaterials.length} results</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredMaterials.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => {
                    setSelectedVariantId(variant.id);
                    setActiveImageIndex(0);
                  }}
                  className={`overflow-hidden rounded-2xl border text-left transition ${
                    selectedVariant?.id === variant.id
                      ? "border-[#C7A36B] bg-white/[0.05]"
                      : "border-white/10 bg-white/[0.01] hover:border-white/30"
                  }`}
                >
                  <img
                    src={variant.images[0]?.src}
                    alt={`${variant.variantName} preview`}
                    className="h-44 w-full object-cover"
                  />
                  <div className="space-y-1 p-4">
                    <p className="text-base font-medium">{variant.variantName}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-white/60">{variant.category}</p>
                    {variant.articleNumber ? (
                      <p className="text-sm text-white/70">Article: {variant.articleNumber}</p>
                    ) : null}
                  </div>
                </button>
              ))}
            </div>
            {filteredMaterials.length === 0 ? (
              <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white/70">
                No variants match this filter combination. Try clearing filters or selecting a different series.
              </p>
            ) : null}
          </div>

          <aside className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6">
            {selectedVariant ? (
              <div className="space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C7A36B]">Variant Detail</p>
                  <h3 className="mt-2 text-2xl font-semibold">{selectedVariant.variantName}</h3>
                  <p className="mt-1 text-sm text-white/70">{selectedVariant.series}</p>
                  {selectedVariant.articleNumber ? (
                    <p className="text-sm text-white/60">Article Number: {selectedVariant.articleNumber}</p>
                  ) : null}
                </div>

                <div>
                  <img
                    src={selectedVariant.images[activeImageIndex]?.src}
                    alt={selectedVariant.images[activeImageIndex]?.label}
                    className="h-56 w-full rounded-xl object-cover"
                  />
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {selectedVariant.images.map((image, index) => (
                      <button
                        key={image.label}
                        onClick={() => setActiveImageIndex(index)}
                        className={`rounded-lg border p-2 text-left text-xs transition ${
                          activeImageIndex === index
                            ? "border-[#C7A36B] bg-white/10"
                            : "border-white/10 hover:border-white/35"
                        }`}
                      >
                        {image.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-medium">Material Characteristics</p>
                  <ul className="space-y-1.5 text-sm text-white/75">
                    {selectedVariant.characteristics.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button className="rounded-full bg-[#C7A36B] px-4 py-2 text-sm font-medium text-[#101010]">
                    Request Sample
                  </button>
                  <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85">
                    Request Information
                  </button>
                  <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85">
                    Contact for Pricing
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-white/70">Select a variant to view details.</p>
            )}
          </aside>
        </div>
      </section>

      <section id="collections" className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-14 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <p className="text-sm text-white/70">Black Series</p>
            <p className="mt-2 text-sm text-white/75">Matte, Dynamic and Alcantara Style variants grouped with consistent naming and article references.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <p className="text-sm text-white/70">Stone Series</p>
            <p className="mt-2 text-sm text-white/75">Neutral structured options for broad collection pairing across contemporary material boards.</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <p className="text-sm text-white/70">Natural Series</p>
              <p className="mt-2 text-sm text-white/75">Warm and soft-touch alternatives in the &quot;Others&quot; color group for non-standard programs.</p>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C7A36B]">About</p>
            <h3 className="mt-2 text-3xl font-semibold">B2B supplier positioning</h3>
            <p className="mt-4 max-w-2xl text-white/75">
              We supply synthetic leather materials to manufacturers, converters, and sourcing teams. The catalog is structured for technical and commercial communication, sample requests, and collection planning.
            </p>
          </div>
          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm text-white/75">
            <a href="#" className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2 transition hover:border-white/35">
              Download PDF Catalog <Download size={15} />
            </a>
            <a href="#materials" className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2 transition hover:border-white/35">
              View Color Chart Overview <ArrowRight size={15} />
            </a>
            <div className="flex items-start gap-2 rounded-lg border border-white/10 px-3 py-2">
              <Globe2 size={15} className="mt-0.5" />
              <p>International material supply support available on request.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-10">
          <div>
            <p className="text-lg font-semibold">Material inquiries and sampling</p>
            <p className="text-sm text-white/70">Share series, variant, and article references for faster assistance.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="rounded-full bg-[#C7A36B] px-4 py-2 text-sm font-medium text-[#101010]">Request Sample</button>
            <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85">Request Information</button>
            <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85">Contact for Pricing</button>
          </div>
        </div>
      </section>
    </main>
  );
}
