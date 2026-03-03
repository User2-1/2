"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Download, Filter, MapPin, Truck } from "lucide-react";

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
    id: "black-matte",
    series: "Black Series",
    category: "Smooth",
    color: "Black",
    texture: "Fine Grain",
    surfaceType: "Smooth",
    pattern: "Plain",
    finish: "Matte",
    variantName: "Black Matte 01",
    characteristics: [
      "Selected for professional interior projects",
      "Consistent surface appearance across rolls",
      "Balanced matte visual character",
      "Suitable for cutting, bonding and sewing workflows",
    ],
    images: [
      {
        label: "Macro texture detail",
        src: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Side light texture",
        src: "https://images.unsplash.com/photo-1560787313-5dff3307e257?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Surface depth view",
        src: "https://images.unsplash.com/photo-1623577961071-58f4244be2cc?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Additional angle",
        src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1600&q=80",
      },
    ],
  },
  {
    id: "black-dynamic",
    series: "Black Series",
    category: "Dynamic",
    color: "Black",
    texture: "Structured Grain",
    surfaceType: "Embossed",
    pattern: "Micro Grid",
    finish: "Dynamic",
    variantName: "Black Dynamic 02",
    characteristics: [
      "Structured texture for differentiated visual depth",
      "Surface selected for routine upholstery handling",
      "Controlled finish for premium restrained aesthetics",
      "Compatible with professional trimming processes",
    ],
    images: [
      {
        label: "Macro texture detail",
        src: "https://images.unsplash.com/photo-1616627561839-074385245ff6?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Side light texture",
        src: "https://images.unsplash.com/photo-1611485988300-b7530d4ecb36?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Surface depth view",
        src: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Additional angle",
        src: "https://images.unsplash.com/photo-1505904267569-06f8ff95e3f6?auto=format&fit=crop&w=1600&q=80",
      },
    ],
  },
  {
    id: "black-alcantara-style",
    series: "Black Series",
    category: "Alcantara Style",
    color: "Black",
    texture: "Suede Touch",
    surfaceType: "Microfiber Style",
    pattern: "Plain",
    finish: "Soft Matte",
    variantName: "Black Alcantara Style 03",
    characteristics: [
      "Soft-touch visual profile for premium programs",
      "Even nap-like appearance under side lighting",
      "Low-reflection finish suited to interior palettes",
      "Selected for professional upholstery applications",
    ],
    images: [
      {
        label: "Macro texture detail",
        src: "https://images.unsplash.com/photo-1617953141905-b27fb1b8be6a?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Side light texture",
        src: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Surface depth view",
        src: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Additional angle",
        src: "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=1600&q=80",
      },
    ],
  },
  {
    id: "stone-matte",
    series: "Stone Series",
    category: "Smooth",
    color: "Gray",
    texture: "Fine Grain",
    surfaceType: "Smooth",
    pattern: "Plain",
    finish: "Matte",
    variantName: "Stone Matte 11",
    characteristics: [
      "Neutral tone for broad project matching",
      "Uniform grain for consistent visual results",
      "Selected for sustained interior use",
      "Appropriate for trim and panel applications",
    ],
    images: [
      {
        label: "Macro texture detail",
        src: "https://images.unsplash.com/photo-1582582429416-92d7a2f4d4f2?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Side light texture",
        src: "https://images.unsplash.com/photo-1579762593131-b8945254345b?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Surface depth view",
        src: "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Additional angle",
        src: "https://images.unsplash.com/photo-1516822003754-cca485356ecb?auto=format&fit=crop&w=1600&q=80",
      },
    ],
  },
  {
    id: "stone-dynamic",
    series: "Stone Series",
    category: "Dynamic",
    color: "Gray",
    texture: "Structured Grain",
    surfaceType: "Embossed",
    pattern: "Linear",
    finish: "Dynamic",
    variantName: "Stone Dynamic 12",
    characteristics: [
      "Directional pattern for modern interior layouts",
      "Surface selected for routine professional processing",
      "Balanced visual depth across light conditions",
      "Supports coordinated color and finish programs",
    ],
    images: [
      {
        label: "Macro texture detail",
        src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Side light texture",
        src: "https://images.unsplash.com/photo-1464219222984-216ebffaaf85?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Surface depth view",
        src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Additional angle",
        src: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1600&q=80",
      },
    ],
  },
  {
    id: "sand-soft",
    series: "Natural Series",
    category: "Alcantara Style",
    color: "Others",
    texture: "Suede Touch",
    surfaceType: "Microfiber Style",
    pattern: "Cloud",
    finish: "Soft Matte",
    variantName: "Sand Soft 21",
    characteristics: [
      "Warm tone for upholstery and trim projects",
      "Refined texture with restrained reflection",
      "Suitable for premium interior compositions",
      "Selected for consistent processing behavior",
    ],
    images: [
      {
        label: "Macro texture detail",
        src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Side light texture",
        src: "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Surface depth view",
        src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80",
      },
      {
        label: "Additional angle",
        src: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1600&q=80",
      },
    ],
  },
];

const filterDefinitions: { key: FilterKey; label: string; options: string[] }[] = [
  { key: "color", label: "Color", options: ["Black", "Gray", "Others"] },
  {
    key: "texture",
    label: "Texture",
    options: ["Fine Grain", "Structured Grain", "Suede Touch"],
  },
  {
    key: "series",
    label: "Series",
    options: ["Black Series", "Stone Series", "Natural Series"],
  },
  {
    key: "surfaceType",
    label: "Surface Type",
    options: ["Smooth", "Embossed", "Microfiber Style"],
  },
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

const seriesOptions = ["Black Series", "Stone Series", "Natural Series"];

export default function Home() {
  const [activeSeries, setActiveSeries] = useState<string>(seriesOptions[0]);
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
    <main className="min-h-screen bg-[#111111] text-[#ECEAE4]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#111111]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-lg font-semibold tracking-tight">Lederstoffe</p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8A774]">Material Distributor | Austria</p>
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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(200,167,116,0.24),transparent_32%),radial-gradient(circle_at_85%_0%,rgba(255,255,255,0.08),transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
            Lederstoffe
            <br />
            Premium Automotive &amp; Upholstery Materials
            <br />
            Available from Stock. Delivered Across Europe.
          </h1>
          <p className="mt-6 max-w-3xl text-white/80">
            Based in Austria, Lederstoffe supplies high-quality PU and PVC based synthetic materials for
            automotive, marine and upholstery applications - available from 1 meter with fast 2-4 day
            delivery across Europe.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/75">
            <span className="rounded-full border border-white/20 px-3 py-1.5">Based in Austria</span>
            <span className="rounded-full border border-white/20 px-3 py-1.5">Shipping across Europe</span>
            <span className="rounded-full border border-white/20 px-3 py-1.5">Available from 1 meter</span>
            <span className="rounded-full border border-white/20 px-3 py-1.5">2-4 day delivery</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#materials"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8A774] px-5 py-2.5 text-sm font-medium text-[#111111] transition hover:opacity-90"
            >
              Explore Materials <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition hover:border-white/45"
            >
              Request Information
            </a>
          </div>
        </div>
      </section>

      <section id="materials" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8A774]">Materials</p>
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
          {seriesOptions.map((series) => (
            <button
              key={series}
              onClick={() => {
                setActiveSeries(series);
                setSelectedVariantId(null);
                setActiveImageIndex(0);
              }}
              className={`rounded-full px-4 py-2 text-sm transition ${
                activeSeries === series
                  ? "bg-[#C8A774] text-[#111111]"
                  : "border border-white/20 text-white/85 hover:border-white/45"
              }`}
            >
              {series}
            </button>
          ))}
        </div>

        <div className="mb-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6">
          <div className="mb-4 flex items-center gap-2 text-sm text-white/70">
            <Filter size={16} /> Filter Materials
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
                            ? "bg-white text-[#111111]"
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
                      ? "border-[#C8A774] bg-white/[0.05]"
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
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C8A774]">Variant Detail</p>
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
                            ? "border-[#C8A774] bg-white/10"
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
                  <button className="rounded-full bg-[#C8A774] px-4 py-2 text-sm font-medium text-[#111111]">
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
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h3 className="text-3xl font-semibold">Applications</h3>
          <p className="mt-2 text-white/75">Materials supplied by Lederstoffe are used in:</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Passenger vehicle interiors",
              "Commercial vehicles and trucks",
              "Buses and fleet conversions",
              "Marine and yacht interiors",
              "Premium furniture and upholstery",
            ].map((application) => (
              <div key={application} className="rounded-2xl border border-white/10 bg-black/20 p-5 text-sm text-white/80">
                {application}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h3 className="text-3xl font-semibold">About Lederstoffe</h3>
            <p className="mt-4 text-white/75">
              Lederstoffe is a specialized material distributor based in Zell am See, Austria, supplying
              automotive interior specialists, upholsterers, converters and trade partners across Europe.
            </p>
            <p className="mt-4 text-white/75">
              The portfolio includes a wide range of PU and PVC based synthetic materials in various
              surface structures, colors and technical configurations - selected for durability, surface
              consistency and professional processing.
            </p>
            <p className="mt-4 text-white/75">
              With stocked inventory and reliable logistics, Lederstoffe offers flexible order quantities
              starting from 1 meter and delivery within 2-4 business days across Europe.
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm text-white/80">
            <a
              href="#"
              className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2 transition hover:border-white/35"
            >
              Download PDF Catalog <Download size={15} />
            </a>
            <a
              href="#materials"
              className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2 transition hover:border-white/35"
            >
              View Color Chart Overview <ArrowRight size={15} />
            </a>
            <div className="flex items-start gap-2 rounded-lg border border-white/10 px-3 py-2">
              <Truck size={15} className="mt-0.5" />
              <p>Stocked inventory and fast delivery across Europe.</p>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-white/10 px-3 py-2">
              <MapPin size={15} className="mt-0.5" />
              <p>Based in Austria, serving trade partners internationally.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h3 className="text-3xl font-semibold">Material Portfolio</h3>
          <p className="mt-5 text-white/75">The product range includes:</p>
          <ul className="mt-4 space-y-2 text-white/80">
            <li>- PU-based automotive synthetic leather</li>
            <li>- PVC-based coated materials</li>
            <li>- Specialty surface finishes</li>
            <li>- Selected premium materials such as Alcantara&reg;</li>
          </ul>
          <p className="mt-5 text-sm text-white/75">
            Detailed specifications, color variations and samples are available upon request.
          </p>
          <p className="mt-3 text-xs text-white/60">Alcantara&reg; is a registered trademark of Alcantara S.p.A.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <h3 className="text-3xl font-semibold">Technical Performance</h3>
        <p className="mt-4 max-w-4xl text-white/75">
          Materials are selected for professional interior applications and meet general automotive usage
          requirements. Full technical documentation and datasheets are available upon request.
        </p>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h3 className="text-3xl font-semibold">Selection Principles</h3>
          <p className="mt-4 text-white/75">The Lederstoffe portfolio is structured around four key criteria:</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-medium">Durability</p>
              <p className="mt-2 text-sm text-white/75">Selected for sustained interior use.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-medium">Surface Precision</p>
              <p className="mt-2 text-sm text-white/75">Consistent grain structure and uniform roll quality.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-medium">Processing Compatibility</p>
              <p className="mt-2 text-sm text-white/75">
                Suitable for industry-standard cutting, bonding and sewing.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
              <p className="text-sm font-medium">Professional Aesthetics</p>
              <p className="mt-2 text-sm text-white/75">Refined textures and color consistency.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-black/25">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <h3 className="text-3xl font-semibold">Request Information</h3>
          <p className="mt-4 max-w-3xl text-white/75">
            For samples, pricing inquiries or technical documentation, please contact Lederstoffe directly.
          </p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm text-white/80">
            <p className="font-medium text-white">Lederstoffe</p>
            <p>Kitzsteinhornstrasse 63</p>
            <p>5700 Zell am See</p>
            <p>Austria</p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 text-sm text-white/75">
            <span className="rounded-full border border-white/20 px-3 py-1.5">Shipping across Europe</span>
            <span className="rounded-full border border-white/20 px-3 py-1.5">Orders available from 1 meter</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button className="rounded-full bg-[#C8A774] px-4 py-2 text-sm font-medium text-[#111111]">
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
      </section>
    </main>
  );
}
