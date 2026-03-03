"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Download, Filter, MapPin, Truck } from "lucide-react";

export type Lang = "de" | "en" | "ru";

type FilterKey = "color" | "texture" | "series" | "surfaceType" | "pattern" | "finish";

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
  characteristics: string[];
  images: {
    label: string;
    src: string;
  }[];
};

type LocaleContent = {
  languageLabel: string;
  nav: { id: string; label: string }[];
  hero: {
    titleLine2: string;
    titleLine3: string;
    description: string;
    trust: string[];
    explore: string;
    requestInfo: string;
  };
  materialsSectionTitle: string;
  materialsSectionSubtitle: string;
  clearFilters: string;
  filterTitle: string;
  variantsLabel: string;
  resultsLabel: string;
  noResults: string;
  variantDetail: string;
  characteristicsTitle: string;
  ctas: {
    sample: string;
    info: string;
    pricing: string;
  };
  applications: {
    title: string;
    intro: string;
    items: string[];
  };
  about: {
    title: string;
    p1: string;
    p2: string;
    p3: string;
    download: string;
    chart: string;
    logistics: string;
    base: string;
  };
  portfolio: {
    title: string;
    intro: string;
    items: string[];
    details: string;
    legal: string;
  };
  technical: {
    title: string;
    text: string;
  };
  principles: {
    title: string;
    intro: string;
    items: { title: string; text: string }[];
  };
  contact: {
    title: string;
    intro: string;
    shipping: string;
    minOrder: string;
  };
  footer: {
    positioning: string;
    rights: string;
  };
  filters: { key: FilterKey; label: string; options: string[] }[];
  series: string[];
  materials: MaterialVariant[];
};

const contentByLang: Record<Lang, LocaleContent> = {
  en: {
    languageLabel: "EN",
    nav: [
      { id: "home", label: "Home" },
      { id: "materials", label: "Materials" },
      { id: "collections", label: "Collections" },
      { id: "about", label: "About" },
      { id: "contact", label: "Contact" },
    ],
    hero: {
      titleLine2: "Premium Automotive & Upholstery Materials",
      titleLine3: "Available from Stock. Delivered Across Europe.",
      description:
        "Based in Austria, Leder Stoffe supplies high-quality PU and PVC based synthetic materials for automotive, marine and upholstery applications — available from 1 meter with fast 2–4 day delivery across Europe.",
      trust: ["Based in Austria", "Shipping across Europe", "Available from 1 meter", "2–4 day delivery"],
      explore: "Explore Materials",
      requestInfo: "Request Information",
    },
    materialsSectionTitle: "Series and Variants",
    materialsSectionSubtitle: "Materials",
    clearFilters: "Clear Filters",
    filterTitle: "Filter Materials",
    variantsLabel: "Variants",
    resultsLabel: "results",
    noResults: "No variants match this filter combination. Try clearing filters or selecting a different series.",
    variantDetail: "Variant Detail",
    characteristicsTitle: "Material Characteristics",
    ctas: {
      sample: "Request Sample",
      info: "Request Information",
      pricing: "Contact for Pricing",
    },
    applications: {
      title: "Applications",
      intro: "Materials supplied by Leder Stoffe are used in:",
      items: [
        "Passenger vehicle interiors",
        "Commercial vehicles and trucks",
        "Buses and fleet conversions",
        "Marine and yacht interiors",
        "Premium furniture and upholstery",
      ],
    },
    about: {
      title: "About Leder Stoffe",
      p1: "Leder Stoffe is a specialized material distributor based in Zell am See, Austria, supplying automotive interior specialists, upholsterers, converters and trade partners across Europe.",
      p2: "The portfolio includes a wide range of PU and PVC based synthetic materials in various surface structures, colors and technical configurations — selected for durability, surface consistency and professional processing.",
      p3: "With stocked inventory and reliable logistics, Leder Stoffe offers flexible order quantities starting from 1 meter and delivery within 2–4 business days across Europe.",
      download: "Download PDF Catalog",
      chart: "View Color Chart Overview",
      logistics: "Stocked inventory and fast delivery across Europe.",
      base: "Based in Austria, serving trade partners internationally.",
    },
    portfolio: {
      title: "Material Portfolio",
      intro: "The product range includes:",
      items: [
        "PU-based automotive synthetic leather",
        "PVC-based coated materials",
        "Specialty surface finishes",
        "Selected premium materials such as Alcantara®",
      ],
      details: "Detailed specifications, color variations and samples are available upon request.",
      legal: "Alcantara® is a registered trademark of Alcantara S.p.A.",
    },
    technical: {
      title: "Technical Performance",
      text: "Materials are selected for professional interior applications and meet general automotive usage requirements. Full technical documentation and datasheets are available upon request.",
    },
    principles: {
      title: "Selection Principles",
      intro: "The Leder Stoffe portfolio is structured around four key criteria:",
      items: [
        { title: "Durability", text: "Selected for sustained interior use." },
        { title: "Surface Precision", text: "Consistent grain structure and uniform roll quality." },
        {
          title: "Processing Compatibility",
          text: "Suitable for industry-standard cutting, bonding and sewing.",
        },
        { title: "Professional Aesthetics", text: "Refined textures and color consistency." },
      ],
    },
    contact: {
      title: "Request Information",
      intro: "For samples, pricing inquiries or technical documentation, please contact Leder Stoffe directly.",
      shipping: "Shipping across Europe",
      minOrder: "Orders available from 1 meter",
    },
    footer: {
      positioning: "Austrian-based automotive and upholstery material distributor with stocked inventory and fast European delivery.",
      rights: "All rights reserved.",
    },
    filters: [
      { key: "color", label: "Color", options: ["Black", "Gray", "Others"] },
      { key: "texture", label: "Texture", options: ["Fine Grain", "Structured Grain", "Suede Touch"] },
      { key: "series", label: "Series", options: ["Black Series", "Stone Series", "Natural Series"] },
      { key: "surfaceType", label: "Surface Type", options: ["Smooth", "Embossed", "Microfiber Style"] },
      { key: "pattern", label: "Pattern", options: ["Plain", "Micro Grid", "Linear", "Cloud"] },
      { key: "finish", label: "Finish", options: ["Matte", "Dynamic", "Soft Matte"] },
    ],
    series: ["Black Series", "Stone Series", "Natural Series"],
    materials: [
      {
        id: "black-matte",
        series: "Black Series",
        category: "Smooth",
        color: "Black",
        texture: "Fine Grain",
        surfaceType: "Smooth",
        pattern: "Plain",
        finish: "Matte",
        variantName: "Black Matte",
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
        variantName: "Black Dynamic",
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
        id: "black-suede",
        series: "Black Series",
        category: "Alcantara Style",
        color: "Black",
        texture: "Suede Touch",
        surfaceType: "Microfiber Style",
        pattern: "Plain",
        finish: "Soft Matte",
        variantName: "Black Suede Touch",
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
        variantName: "Stone Matte",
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
        variantName: "Stone Dynamic",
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
        variantName: "Sand Soft",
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
    ],
  },
  de: {
    languageLabel: "DE",
    nav: [
      { id: "home", label: "Start" },
      { id: "materials", label: "Materialien" },
      { id: "collections", label: "Anwendungen" },
      { id: "about", label: "Über uns" },
      { id: "contact", label: "Kontakt" },
    ],
      hero: {
        titleLine2: "Premium Automotive & Upholstery Materials",
        titleLine3: "Stocked in Austria. Delivered Across Europe.",
        description:
          "Leder Stoffe mit Sitz in Österreich beliefert Automotive-Sattler, Innenausstatter und Handelspartner europaweit mit hochwertigen PU- und PVC-basierten Materialien – bereits ab 1 Meter und mit 2–4 Tagen Lieferzeit innerhalb Europas.",
      trust: ["Standort Österreich", "Europaweiter Versand", "Ab 1 Meter bestellbar", "2–4 Tage Lieferzeit"],
      explore: "Materialien ansehen",
      requestInfo: "Information anfragen",
    },
    materialsSectionTitle: "Serien und Varianten",
    materialsSectionSubtitle: "Materialien",
    clearFilters: "Filter zurücksetzen",
    filterTitle: "Materialien filtern",
    variantsLabel: "Varianten",
    resultsLabel: "Ergebnisse",
    noResults: "Keine Varianten für diese Filterkombination gefunden. Bitte Filter zurücksetzen oder Serie wechseln.",
    variantDetail: "Variantenansicht",
    characteristicsTitle: "Materialeigenschaften",
    ctas: {
      sample: "Muster anfragen",
      info: "Information anfragen",
      pricing: "Preis anfragen",
    },
    applications: {
      title: "Anwendungen",
      intro: "Von Leder Stoffe gelieferte Materialien werden eingesetzt in:",
      items: [
        "Pkw-Innenräumen",
        "Nutzfahrzeugen und Lkw",
        "Bussen und Flottenumbauten",
        "Marine- und Yachtinterieurs",
        "Hochwertigen Möbel- und Polsteranwendungen",
      ],
    },
    about: {
      title: "Über Leder Stoffe",
      p1: "Leder Stoffe ist ein spezialisierter Materialdistributor mit Sitz in Zell am See, Österreich, und beliefert Automotive-Innenraumspezialisten, Polsterbetriebe, Verarbeiter und Handelspartner in ganz Europa.",
      p2: "Das Portfolio umfasst ein breites Spektrum an PU- und PVC-basierten synthetischen Materialien in unterschiedlichen Oberflächenstrukturen, Farben und technischen Ausführungen – ausgewählt nach Haltbarkeit, Oberflächenkonsistenz und professioneller Verarbeitbarkeit.",
      p3: "Mit lagernder Ware und verlässlicher Logistik bietet Leder Stoffe flexible Bestellmengen ab 1 Meter sowie Lieferzeiten von 2–4 Werktagen innerhalb Europas.",
      download: "PDF-Katalog herunterladen",
      chart: "Farbübersicht ansehen",
      logistics: "Lagerware und schnelle Lieferung in ganz Europa.",
      base: "Standort Österreich, internationale Belieferung von Geschäftspartnern.",
    },
    portfolio: {
      title: "Materialportfolio",
      intro: "Das Produktsortiment umfasst:",
      items: [
        "PU-basierte Automotive-Kunstleder",
        "PVC-basierte beschichtete Materialien",
        "Spezielle Oberflächenfinishes",
        "Ausgewählte Premiummaterialien wie Alcantara®",
      ],
      details: "Detaillierte Spezifikationen, Farbvarianten und Muster sind auf Anfrage erhältlich.",
      legal: "Alcantara® ist eine eingetragene Marke der Alcantara S.p.A.",
    },
    technical: {
      title: "Technische Einordnung",
      text: "Die Materialien werden für professionelle Innenraumanwendungen ausgewählt und erfüllen allgemeine Anforderungen im Automotive-Einsatz. Vollständige technische Dokumentationen und Datenblätter sind auf Anfrage verfügbar.",
    },
    principles: {
      title: "Auswahlkriterien",
      intro: "Das Leder Stoffe Portfolio basiert auf vier zentralen Kriterien:",
      items: [
        { title: "Haltbarkeit", text: "Ausgewählt für den langfristigen Einsatz im Innenraum." },
        { title: "Oberflächenpräzision", text: "Konstante Narbung und gleichmäßige Rollenqualität." },
        {
          title: "Verarbeitungskompatibilität",
          text: "Geeignet für branchenübliche Schneid-, Klebe- und Nähprozesse.",
        },
        { title: "Professionelle Ästhetik", text: "Präzise Texturen und konsistente Farbwiedergabe." },
      ],
    },
    contact: {
      title: "Information anfragen",
      intro: "Für Muster, Preisanfragen oder technische Unterlagen kontaktieren Sie Leder Stoffe direkt.",
      shipping: "Versand in ganz Europa",
      minOrder: "Bestellungen ab 1 Meter",
    },
    footer: {
      positioning: "Österreichischer Distributor für Automotive- und Polstermaterialien mit Lagerware und schneller Europa-Lieferung.",
      rights: "Alle Rechte vorbehalten.",
    },
    filters: [
      { key: "color", label: "Farbe", options: ["Schwarz", "Grau", "Sonstige"] },
      { key: "texture", label: "Textur", options: ["Feine Narbung", "Strukturierte Narbung", "Velours-Haptik"] },
      { key: "series", label: "Serie", options: ["Schwarz Serie", "Stone Serie", "Natural Serie"] },
      { key: "surfaceType", label: "Oberfläche", options: ["Glatt", "Geprägt", "Mikrofaser-Stil"] },
      { key: "pattern", label: "Muster", options: ["Uni", "Micro Grid", "Linear", "Cloud"] },
      { key: "finish", label: "Finish", options: ["Matt", "Dynamic", "Soft Matt"] },
    ],
    series: ["Schwarz Serie", "Stone Serie", "Natural Serie"],
    materials: [
      {
        id: "black-matte",
        series: "Schwarz Serie",
        category: "Glatt",
        color: "Schwarz",
        texture: "Feine Narbung",
        surfaceType: "Glatt",
        pattern: "Uni",
        finish: "Matt",
        variantName: "Schwarz Matt",
        characteristics: [
          "Ausgewählt für professionelle Innenraumprojekte",
          "Konstantes Oberflächenbild über die gesamte Rolle",
          "Ausgewogene matte Optik",
          "Geeignet für Schneiden, Kleben und Nähen",
        ],
        images: [
          { label: "Makro-Texturdetail", src: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1600&q=80" },
          { label: "Seitliches Lichtbild", src: "https://images.unsplash.com/photo-1560787313-5dff3307e257?auto=format&fit=crop&w=1600&q=80" },
          { label: "Oberflächentiefe", src: "https://images.unsplash.com/photo-1623577961071-58f4244be2cc?auto=format&fit=crop&w=1600&q=80" },
          { label: "Zusätzliche Ansicht", src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
      {
        id: "black-dynamic",
        series: "Schwarz Serie",
        category: "Dynamic",
        color: "Schwarz",
        texture: "Strukturierte Narbung",
        surfaceType: "Geprägt",
        pattern: "Micro Grid",
        finish: "Dynamic",
        variantName: "Schwarz Dynamic",
        characteristics: [
          "Strukturierte Oberfläche für differenzierte Tiefenwirkung",
          "Für routinierte Polsterverarbeitung ausgewählt",
          "Kontrolliertes Finish mit zurückhaltender Premium-Wirkung",
          "Kompatibel mit professionellen Trimprozessen",
        ],
        images: [
          { label: "Makro-Texturdetail", src: "https://images.unsplash.com/photo-1616627561839-074385245ff6?auto=format&fit=crop&w=1600&q=80" },
          { label: "Seitliches Lichtbild", src: "https://images.unsplash.com/photo-1611485988300-b7530d4ecb36?auto=format&fit=crop&w=1600&q=80" },
          { label: "Oberflächentiefe", src: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1600&q=80" },
          { label: "Zusätzliche Ansicht", src: "https://images.unsplash.com/photo-1505904267569-06f8ff95e3f6?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
      {
        id: "black-suede",
        series: "Schwarz Serie",
        category: "Alcantara Style",
        color: "Schwarz",
        texture: "Velours-Haptik",
        surfaceType: "Mikrofaser-Stil",
        pattern: "Uni",
        finish: "Soft Matt",
        variantName: "Schwarz Velours",
        characteristics: [
          "Weicher Look für hochwertige Programme",
          "Gleichmäßige Wirkung bei seitlichem Licht",
          "Niedrige Reflexion für ruhige Innenraumkonzepte",
          "Ausgewählt für professionelle Polsteranwendungen",
        ],
        images: [
          { label: "Makro-Texturdetail", src: "https://images.unsplash.com/photo-1617953141905-b27fb1b8be6a?auto=format&fit=crop&w=1600&q=80" },
          { label: "Seitliches Lichtbild", src: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1600&q=80" },
          { label: "Oberflächentiefe", src: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1600&q=80" },
          { label: "Zusätzliche Ansicht", src: "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
      {
        id: "stone-matte",
        series: "Stone Serie",
        category: "Glatt",
        color: "Grau",
        texture: "Feine Narbung",
        surfaceType: "Glatt",
        pattern: "Uni",
        finish: "Matt",
        variantName: "Stone Matt",
        characteristics: [
          "Neutraler Farbton für breite Projektanpassung",
          "Einheitliche Narbung für konsistente Ergebnisse",
          "Ausgewählt für dauerhafte Innenraumnutzung",
          "Geeignet für Verkleidungs- und Paneelanwendungen",
        ],
        images: [
          { label: "Makro-Texturdetail", src: "https://images.unsplash.com/photo-1582582429416-92d7a2f4d4f2?auto=format&fit=crop&w=1600&q=80" },
          { label: "Seitliches Lichtbild", src: "https://images.unsplash.com/photo-1579762593131-b8945254345b?auto=format&fit=crop&w=1600&q=80" },
          { label: "Oberflächentiefe", src: "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80" },
          { label: "Zusätzliche Ansicht", src: "https://images.unsplash.com/photo-1516822003754-cca485356ecb?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
      {
        id: "stone-dynamic",
        series: "Stone Serie",
        category: "Dynamic",
        color: "Grau",
        texture: "Strukturierte Narbung",
        surfaceType: "Geprägt",
        pattern: "Linear",
        finish: "Dynamic",
        variantName: "Stone Dynamic",
        characteristics: [
          "Gerichtete Struktur für moderne Innenraumkonzepte",
          "Für tägliche professionelle Verarbeitung ausgewählt",
          "Ausgewogene Tiefenwirkung bei wechselnden Lichtverhältnissen",
          "Unterstützt abgestimmte Farb- und Finish-Programme",
        ],
        images: [
          { label: "Makro-Texturdetail", src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80" },
          { label: "Seitliches Lichtbild", src: "https://images.unsplash.com/photo-1464219222984-216ebffaaf85?auto=format&fit=crop&w=1600&q=80" },
          { label: "Oberflächentiefe", src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80" },
          { label: "Zusätzliche Ansicht", src: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
      {
        id: "sand-soft",
        series: "Natural Serie",
        category: "Alcantara Style",
        color: "Sonstige",
        texture: "Velours-Haptik",
        surfaceType: "Mikrofaser-Stil",
        pattern: "Cloud",
        finish: "Soft Matt",
        variantName: "Sand Soft",
        characteristics: [
          "Warmer Ton für Polster- und Trimprojekte",
          "Feine Textur mit zurückhaltender Reflexion",
          "Geeignet für hochwertige Innenraumkompositionen",
          "Ausgewählt für konstantes Verarbeitungsverhalten",
        ],
        images: [
          { label: "Makro-Texturdetail", src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1600&q=80" },
          { label: "Seitliches Lichtbild", src: "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=80" },
          { label: "Oberflächentiefe", src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80" },
          { label: "Zusätzliche Ansicht", src: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
    ],
  },
  ru: {
    languageLabel: "RU",
    nav: [
      { id: "home", label: "Главная" },
      { id: "materials", label: "Материалы" },
      { id: "collections", label: "Применение" },
      { id: "about", label: "О компании" },
      { id: "contact", label: "Контакты" },
    ],
    hero: {
      titleLine2: "Премиальные материалы для автомобильных и мебельных интерьеров",
      titleLine3: "Со склада. Доставка по всей Европе.",
      description:
        "Компания Leder Stoffe, расположенная в Австрии, поставляет высококачественные материалы на основе PU и PVC для автомобильных, морских и мебельных интерьеров. Минимальный заказ — от 1 метра. Срок доставки по Европе — 2–4 рабочих дня.",
      trust: ["Австрия", "Доставка по Европе", "От 1 метра", "2–4 дня"],
      explore: "Смотреть материалы",
      requestInfo: "Запросить информацию",
    },
    materialsSectionTitle: "Серии и варианты",
    materialsSectionSubtitle: "Материалы",
    clearFilters: "Сбросить фильтры",
    filterTitle: "Фильтры материалов",
    variantsLabel: "Варианты",
    resultsLabel: "результатов",
    noResults: "По этой комбинации фильтров варианты не найдены. Сбросьте фильтры или выберите другую серию.",
    variantDetail: "Детали варианта",
    characteristicsTitle: "Характеристики материала",
    ctas: {
      sample: "Запросить образец",
      info: "Запросить информацию",
      pricing: "Запросить цену",
    },
    applications: {
      title: "Применение",
      intro: "Материалы, поставляемые Leder Stoffe, используются в:",
      items: [
        "Интерьерах легковых автомобилей",
        "Коммерческом транспорте и грузовиках",
        "Автобусах и переоборудовании автопарков",
        "Морских и яхтенных интерьерах",
        "Премиальной мебели и обивке",
      ],
    },
    about: {
      title: "О Leder Stoffe",
      p1: "Leder Stoffe — специализированный дистрибьютор материалов с офисом в Целль-ам-Зее, Австрия. Компания поставляет материалы для специалистов по автомобильным интерьерам, обивщиков, переработчиков и торговых партнёров по всей Европе.",
      p2: "Портфель включает широкий выбор синтетических материалов на основе PU и PVC с различной структурой поверхности, цветами и техническими конфигурациями — отобранных по критериям износостойкости, стабильности поверхности и профессиональной обработки.",
      p3: "Благодаря складским запасам и надежной логистике Leder Stoffe обеспечивает гибкие объемы поставки от 1 метра и доставку по Европе в течение 2–4 рабочих дней.",
      download: "Скачать PDF-каталог",
      chart: "Открыть карту цветов",
      logistics: "Складские запасы и быстрая доставка по Европе.",
      base: "Базирование в Австрии, поставки международным B2B-партнёрам.",
    },
    portfolio: {
      title: "Портфель материалов",
      intro: "Ассортимент включает:",
      items: [
        "Автомобильные синтетические материалы на основе PU",
        "Покрытые материалы на основе PVC",
        "Специальные варианты финишной поверхности",
        "Отдельные премиальные материалы, включая Alcantara®",
      ],
      details: "Подробные спецификации, цветовые варианты и образцы предоставляются по запросу.",
      legal: "Alcantara® является зарегистрированным товарным знаком Alcantara S.p.A.",
    },
    technical: {
      title: "Технический уровень",
      text: "Материалы отбираются для профессионального применения в интерьерных проектах и соответствуют общим требованиям автомобильной эксплуатации. Полная техническая документация и datasheets предоставляются по запросу.",
    },
    principles: {
      title: "Критерии отбора",
      intro: "Портфель Leder Stoffe сформирован по четырём ключевым критериям:",
      items: [
        { title: "Долговечность", text: "Отбор для длительной эксплуатации в интерьере." },
        { title: "Точность поверхности", text: "Стабильная структура зерна и равномерное качество рулонов." },
        {
          title: "Совместимость с обработкой",
          text: "Подходит для стандартных процессов резки, склеивания и пошива.",
        },
        { title: "Профессиональная эстетика", text: "Выверенные текстуры и стабильная цветопередача." },
      ],
    },
    contact: {
      title: "Запрос информации",
      intro: "Для образцов, запросов цен или технической документации свяжитесь с Leder Stoffe напрямую.",
      shipping: "Доставка по Европе",
      minOrder: "Заказы от 1 метра",
    },
    footer: {
      positioning: "Австрийский дистрибьютор материалов для автомобильной и мебельной обивки со складскими запасами и быстрой доставкой по Европе.",
      rights: "Все права защищены.",
    },
    filters: [
      { key: "color", label: "Цвет", options: ["Черный", "Серый", "Другие"] },
      { key: "texture", label: "Текстура", options: ["Мелкое зерно", "Структурное зерно", "Замшевая фактура"] },
      { key: "series", label: "Серия", options: ["Черная серия", "Серия Stone", "Серия Natural"] },
      { key: "surfaceType", label: "Тип поверхности", options: ["Гладкая", "Тисненая", "Стиль микрофибры"] },
      { key: "pattern", label: "Узор", options: ["Однотонный", "Micro Grid", "Linear", "Cloud"] },
      { key: "finish", label: "Финиш", options: ["Матовый", "Dynamic", "Soft Matte"] },
    ],
    series: ["Черная серия", "Серия Stone", "Серия Natural"],
    materials: [
      {
        id: "black-matte",
        series: "Черная серия",
        category: "Гладкая",
        color: "Черный",
        texture: "Мелкое зерно",
        surfaceType: "Гладкая",
        pattern: "Однотонный",
        finish: "Матовый",
        variantName: "Black Matte",
        characteristics: [
          "Отобран для профессиональных интерьерных проектов",
          "Стабильный внешний вид поверхности по всей длине рулона",
          "Сдержанный матовый визуальный характер",
          "Подходит для резки, склеивания и пошива",
        ],
        images: [
          { label: "Макро-фактура", src: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1600&q=80" },
          { label: "Боковой свет", src: "https://images.unsplash.com/photo-1560787313-5dff3307e257?auto=format&fit=crop&w=1600&q=80" },
          { label: "Глубина поверхности", src: "https://images.unsplash.com/photo-1623577961071-58f4244be2cc?auto=format&fit=crop&w=1600&q=80" },
          { label: "Дополнительный ракурс", src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
      {
        id: "black-dynamic",
        series: "Черная серия",
        category: "Dynamic",
        color: "Черный",
        texture: "Структурное зерно",
        surfaceType: "Тисненая",
        pattern: "Micro Grid",
        finish: "Dynamic",
        variantName: "Black Dynamic",
        characteristics: [
          "Структурная поверхность для выраженной глубины",
          "Поверхность отобрана для регулярной профессиональной обработки",
          "Контролируемый финиш со сдержанной премиальностью",
          "Совместим с профессиональными процессами отделки",
        ],
        images: [
          { label: "Макро-фактура", src: "https://images.unsplash.com/photo-1616627561839-074385245ff6?auto=format&fit=crop&w=1600&q=80" },
          { label: "Боковой свет", src: "https://images.unsplash.com/photo-1611485988300-b7530d4ecb36?auto=format&fit=crop&w=1600&q=80" },
          { label: "Глубина поверхности", src: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1600&q=80" },
          { label: "Дополнительный ракурс", src: "https://images.unsplash.com/photo-1505904267569-06f8ff95e3f6?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
      {
        id: "black-suede",
        series: "Черная серия",
        category: "Alcantara Style",
        color: "Черный",
        texture: "Замшевая фактура",
        surfaceType: "Стиль микрофибры",
        pattern: "Однотонный",
        finish: "Soft Matte",
        variantName: "Black Suede Touch",
        characteristics: [
          "Мягкий визуальный профиль для премиальных проектов",
          "Равномерный вид при боковом освещении",
          "Низкое отражение для сбалансированной палитры",
          "Отобран для профессиональных обивочных задач",
        ],
        images: [
          { label: "Макро-фактура", src: "https://images.unsplash.com/photo-1617953141905-b27fb1b8be6a?auto=format&fit=crop&w=1600&q=80" },
          { label: "Боковой свет", src: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1600&q=80" },
          { label: "Глубина поверхности", src: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1600&q=80" },
          { label: "Дополнительный ракурс", src: "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
      {
        id: "stone-matte",
        series: "Серия Stone",
        category: "Гладкая",
        color: "Серый",
        texture: "Мелкое зерно",
        surfaceType: "Гладкая",
        pattern: "Однотонный",
        finish: "Матовый",
        variantName: "Stone Matte",
        characteristics: [
          "Нейтральный тон для разных проектных задач",
          "Ровное зерно для стабильного визуального результата",
          "Отобран для длительного использования в интерьере",
          "Подходит для отделки панелей и элементов салона",
        ],
        images: [
          { label: "Макро-фактура", src: "https://images.unsplash.com/photo-1582582429416-92d7a2f4d4f2?auto=format&fit=crop&w=1600&q=80" },
          { label: "Боковой свет", src: "https://images.unsplash.com/photo-1579762593131-b8945254345b?auto=format&fit=crop&w=1600&q=80" },
          { label: "Глубина поверхности", src: "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=1600&q=80" },
          { label: "Дополнительный ракурс", src: "https://images.unsplash.com/photo-1516822003754-cca485356ecb?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
      {
        id: "stone-dynamic",
        series: "Серия Stone",
        category: "Dynamic",
        color: "Серый",
        texture: "Структурное зерно",
        surfaceType: "Тисненая",
        pattern: "Linear",
        finish: "Dynamic",
        variantName: "Stone Dynamic",
        characteristics: [
          "Направленный рисунок для современных интерьерных решений",
          "Поверхность отобрана для ежедневной профессиональной обработки",
          "Сбалансированная глубина фактуры при разном освещении",
          "Поддерживает согласованные цветовые и финишные программы",
        ],
        images: [
          { label: "Макро-фактура", src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1600&q=80" },
          { label: "Боковой свет", src: "https://images.unsplash.com/photo-1464219222984-216ebffaaf85?auto=format&fit=crop&w=1600&q=80" },
          { label: "Глубина поверхности", src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80" },
          { label: "Дополнительный ракурс", src: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
      {
        id: "sand-soft",
        series: "Серия Natural",
        category: "Alcantara Style",
        color: "Другие",
        texture: "Замшевая фактура",
        surfaceType: "Стиль микрофибры",
        pattern: "Cloud",
        finish: "Soft Matte",
        variantName: "Sand Soft",
        characteristics: [
          "Тёплый оттенок для обивки и отделки",
          "Выверенная фактура со сдержанным отражением",
          "Подходит для премиальных интерьерных композиций",
          "Отобран для стабильного поведения в обработке",
        ],
        images: [
          { label: "Макро-фактура", src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1600&q=80" },
          { label: "Боковой свет", src: "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1600&q=80" },
          { label: "Глубина поверхности", src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80" },
          { label: "Дополнительный ракурс", src: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1600&q=80" },
        ],
      },
    ],
  },
};

const languages: { code: Lang; label: string }[] = [
  { code: "de", label: "DE" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

const companyAddress = ["Leder Stoffe", "Kitzsteinhornstraße 63", "5700 Zell am See", "Austria"];

export default function CatalogPage({ lang }: { lang: Lang }) {
  const content = contentByLang[lang];

  const [activeSeries, setActiveSeries] = useState<string>(content.series[0]);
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
    return content.materials.filter((variant) => {
      if (variant.series !== activeSeries) return false;

      return (Object.keys(activeFilters) as FilterKey[]).every((key) => {
        const filterValue = activeFilters[key];
        if (!filterValue) return true;
        return variant[key] === filterValue;
      });
    });
  }, [activeFilters, activeSeries, content.materials]);

  const selectedVariant = useMemo(() => {
    if (!selectedVariantId) return filteredMaterials[0] ?? null;
    return (
      filteredMaterials.find((variant) => variant.id === selectedVariantId) ?? filteredMaterials[0] ?? null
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
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="text-lg font-semibold tracking-tight">Leder Stoffe</p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8A774]">Material Distributor | Austria</p>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-5 text-sm text-white/80 md:flex">
              {content.nav.map((link) => (
                <a key={link.id} href={`#${link.id}`} className="transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/70">
              {languages.map((item, index) => (
                <span key={item.code} className="inline-flex items-center gap-2">
                  <Link
                    href={`/${item.code}`}
                    className={`transition ${
                      item.code === lang ? "text-[#C8A774]" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {index < languages.length - 1 ? <span className="text-white/30">|</span> : null}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(200,167,116,0.24),transparent_32%),radial-gradient(circle_at_85%_0%,rgba(255,255,255,0.08),transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-20">
            <div className="max-w-4xl">
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">Leder Stoffe</h1>
              <p className="mt-4 text-2xl font-medium leading-snug text-white/92 md:text-3xl">{content.hero.titleLine2}</p>
              <p className="mt-2 text-base font-normal leading-relaxed text-white/70 md:text-lg">{content.hero.titleLine3}</p>
            </div>
          <p className="mt-6 max-w-3xl text-white/80">{content.hero.description}</p>

          <div className="mt-7 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/75">
            {content.hero.trust.map((item) => (
              <span key={item} className="rounded-full border border-white/20 px-3 py-1.5">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#materials"
              className="inline-flex items-center gap-2 rounded-full bg-[#C8A774] px-5 py-2.5 text-sm font-medium text-[#111111] transition hover:opacity-90"
            >
              {content.hero.explore} <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium transition hover:border-white/45"
            >
              {content.hero.requestInfo}
            </a>
          </div>
        </div>
      </section>

      <section id="materials" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8A774]">{content.materialsSectionSubtitle}</p>
            <h2 className="mt-2 text-3xl font-semibold">{content.materialsSectionTitle}</h2>
          </div>
          <button
            onClick={clearFilters}
            className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:border-white/50 hover:text-white"
          >
            {content.clearFilters}
          </button>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {content.series.map((series) => (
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
            <Filter size={16} /> {content.filterTitle}
          </div>
          <div className="space-y-4">
            {content.filters.map((definition) => (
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
              <p className="text-sm text-white/70">
                {activeSeries} {content.variantsLabel}
              </p>
              <p className="text-sm text-white/60">
                {filteredMaterials.length} {content.resultsLabel}
              </p>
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
                  </div>
                </button>
              ))}
            </div>
            {filteredMaterials.length === 0 ? (
              <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white/70">
                {content.noResults}
              </p>
            ) : null}
          </div>

          <aside className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6">
            {selectedVariant ? (
              <div className="space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C8A774]">{content.variantDetail}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{selectedVariant.variantName}</h3>
                  <p className="mt-1 text-sm text-white/70">{selectedVariant.series}</p>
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
                  <p className="mb-2 text-sm font-medium">{content.characteristicsTitle}</p>
                  <ul className="space-y-1.5 text-sm text-white/75">
                    {selectedVariant.characteristics.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button className="rounded-full bg-[#C8A774] px-4 py-2 text-sm font-medium text-[#111111]">
                    {content.ctas.sample}
                  </button>
                  <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85">
                    {content.ctas.info}
                  </button>
                  <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85">
                    {content.ctas.pricing}
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-white/70">-</p>
            )}
          </aside>
        </div>
      </section>

      <section id="collections" className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h3 className="text-3xl font-semibold">{content.applications.title}</h3>
          <p className="mt-2 text-white/75">{content.applications.intro}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {content.applications.items.map((application) => (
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
            <h3 className="text-3xl font-semibold">{content.about.title}</h3>
            <p className="mt-4 text-white/75">{content.about.p1}</p>
            <p className="mt-4 text-white/75">{content.about.p2}</p>
            <p className="mt-4 text-white/75">{content.about.p3}</p>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm text-white/80">
            <a
              href="#"
              className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2 transition hover:border-white/35"
            >
              {content.about.download} <Download size={15} />
            </a>
            <a
              href="#materials"
              className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2 transition hover:border-white/35"
            >
              {content.about.chart} <ArrowRight size={15} />
            </a>
            <div className="flex items-start gap-2 rounded-lg border border-white/10 px-3 py-2">
              <Truck size={15} className="mt-0.5" />
              <p>{content.about.logistics}</p>
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-white/10 px-3 py-2">
              <MapPin size={15} className="mt-0.5" />
              <p>{content.about.base}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h3 className="text-3xl font-semibold">{content.portfolio.title}</h3>
          <p className="mt-5 text-white/75">{content.portfolio.intro}</p>
          <ul className="mt-4 space-y-2 text-white/80">
            {content.portfolio.items.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-white/75">{content.portfolio.details}</p>
          <p className="mt-3 text-xs text-white/60">{content.portfolio.legal}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <h3 className="text-3xl font-semibold">{content.technical.title}</h3>
        <p className="mt-4 max-w-4xl text-white/75">{content.technical.text}</p>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h3 className="text-3xl font-semibold">{content.principles.title}</h3>
          <p className="mt-4 text-white/75">{content.principles.intro}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {content.principles.items.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <p className="text-sm font-medium">{item.title}</p>
                <p className="mt-2 text-sm text-white/75">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-black/25">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <h3 className="text-3xl font-semibold">{content.contact.title}</h3>
          <p className="mt-4 max-w-3xl text-white/75">{content.contact.intro}</p>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm text-white/80">
            {companyAddress.map((line, index) => (
              <p key={line} className={index === 0 ? "font-medium text-white" : ""}>
                {line}
              </p>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2 text-sm text-white/75">
            <span className="rounded-full border border-white/20 px-3 py-1.5">{content.contact.shipping}</span>
            <span className="rounded-full border border-white/20 px-3 py-1.5">{content.contact.minOrder}</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button className="rounded-full bg-[#C8A774] px-4 py-2 text-sm font-medium text-[#111111]">
              {content.ctas.sample}
            </button>
            <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85">
              {content.ctas.info}
            </button>
            <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/85">
              {content.ctas.pricing}
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0C0C0C]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>Leder Stoffe — {content.footer.positioning}</p>
          <p>© {new Date().getFullYear()} Leder Stoffe. {content.footer.rights}</p>
        </div>
      </footer>
    </main>
  );
}
