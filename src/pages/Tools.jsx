
import { useState } from "react";
import {
  Palette,
  Copy,
  RefreshCw,
  Type,
  Lightbulb,
  Check,
  LayoutTemplate,
} from "lucide-react";

// Convert HSL colors into HEX format
function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;

  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);

  const f = (n) => {
    const color =
      l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));

    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };

  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

function Tools() {
  const [colors, setColors] = useState([
    "#244C87",
    "#527DB8",
    "#A9D6FF",
    "#DCEBFA",
    "#F4F7FB",
  ]);

  const [copiedColor, setCopiedColor] = useState("");

  // Generate a new color palette
  const generatePalette = () => {
    const baseHue = Math.floor(Math.random() * 360);

    const lightness = [35, 45, 55, 70, 85];
    const saturation = [65, 60, 70, 55, 45];
    const offsets = [-28, -14, 0, 14, 28];

    const newColors = offsets.map((offset, index) =>
      hslToHex(
        (baseHue + offset + 360) % 360,
        saturation[index],
        lightness[index]
      )
    );

    setColors(newColors);
    setCopiedColor("");
  };

  // Copy HEX code
  const copyColor = async (color) => {
    try {
      await navigator.clipboard.writeText(color);
      setCopiedColor(color);

      setTimeout(() => {
        setCopiedColor("");
      }, 1500);
    } catch (error) {
      alert("Unable to copy. Please copy the HEX code manually.");
    }
  };

  const fontPairings = [
    {
      heading: "Poppins",
      body: "Open Sans",
      style: "Modern & Friendly",
      description:
        "A clean and approachable combination for websites and presentations.",
    },
    {
      heading: "Playfair Display",
      body: "Inter",
      style: "Elegant & Professional",
      description:
        "A stylish combination suitable for editorial designs and premium brands.",
    },
    {
      heading: "Montserrat",
      body: "Lora",
      style: "Creative & Balanced",
      description:
        "A balanced pairing for creative projects and marketing materials.",
    },
    {
      heading: "DM Serif Display",
      body: "DM Sans",
      style: "Classic & Contemporary",
      description:
        "A combination that mixes traditional character with a modern feel.",
    },
  ];

  const designTips = [
    {
      number: "01",
      icon: LayoutTemplate,
      title: "Keep Your Layout Simple",
      description:
        "Avoid adding too many elements. Use enough white space to make your design easy to understand.",
    },
    {
      number: "02",
      icon: Palette,
      title: "Choose Colors Carefully",
      description:
        "Use a small color palette and make sure your text has enough contrast against its background.",
    },
    {
      number: "03",
      icon: Type,
      title: "Create Clear Typography",
      description:
        "Use different font sizes and weights to show which information is most important.",
    },
    {
      number: "04",
      icon: Lightbulb,
      title: "Focus on Your Message",
      description:
        "Every design should communicate a clear message. Remove anything that distracts from it.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="bg-brand px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="font-semibold tracking-widest text-blue-200">
            CREATE WITH CONFIDENCE
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Explore Design Tools
          </h1>

          <p className="mt-5 leading-7 text-blue-100">
            Discover useful creative resources, find color inspiration,
            explore font combinations, and improve your design skills.
          </p>
        </div>
      </section>

      {/* Color Palette Generator */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3 text-brand">
              <Palette size={26} />
              <p className="font-semibold">COLOR INSPIRATION</p>
            </div>

            <h2 className="mt-3 text-3xl font-bold text-brand-dark">
              Color Palette Generator
            </h2>

            <p className="mt-3 max-w-xl leading-7 text-gray-600">
              Generate fresh color combinations for your next creative
              project. Copy any HEX code and use it in your designs.
            </p>
          </div>

          <button
            onClick={generatePalette}
            className="flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark"
          >
            <RefreshCw size={18} />
            Generate Palette
          </button>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {colors.map((color) => (
            <div
              key={color}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
            >
              <div
                className="h-36 w-full sm:h-48"
                style={{ backgroundColor: color }}
              />

              <div className="flex items-center justify-between gap-2 p-3">
                <span className="text-sm font-bold text-brand-dark">
                  {color}
                </span>

                <button
                  onClick={() => copyColor(color)}
                  className="rounded-lg bg-gray-100 p-2 text-gray-600 transition hover:bg-blue-100 hover:text-brand"
                  aria-label={`Copy ${color}`}
                  title="Copy HEX code"
                >
                  {copiedColor === color ? (
                    <Check size={17} />
                  ) : (
                    <Copy size={17} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Click the copy icon to copy a color's HEX code.
        </p>
      </section>

      {/* Font Pairing Ideas */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <div className="flex items-center gap-3 text-brand">
              <Type size={26} />
              <p className="font-semibold">TYPOGRAPHY INSPIRATION</p>
            </div>

            <h2 className="mt-3 text-3xl font-bold text-brand-dark">
              Find Your Font Pairing
            </h2>

            <p className="mt-3 max-w-xl leading-7 text-gray-600">
              Explore heading and body font combinations to create a
              consistent visual style.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {fontPairings.map((pairing) => (
              <div
                key={pairing.heading}
                className="rounded-2xl border border-gray-100 bg-background p-7 transition hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-blue-100 px-4 py-2 text-xs font-semibold text-brand">
                    {pairing.style}
                  </span>
                  <Type className="text-brand" size={22} />
                </div>

                <h3 className="mt-7 text-3xl font-bold text-brand-dark">
                  {pairing.heading}
                </h3>

                <p className="mt-3 text-lg text-gray-600">
                  {pairing.body}
                </p>

                <div className="mt-6 border-t border-gray-200 pt-5">
                  <p className="text-sm leading-6 text-gray-500">
                    {pairing.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-brand">
                    Heading: {pairing.heading} · Body: {pairing.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm text-gray-500">
            These are font pairing suggestions. Add the fonts to your project
            separately to use their actual typefaces.
          </p>
        </div>
      </section>

      {/* Design Tips */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10">
          <div className="flex items-center gap-3 text-brand">
            <Lightbulb size={26} />
            <p className="font-semibold">LEARN DESIGN</p>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-brand-dark">
            Simple Tips for Better Designs
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-gray-600">
            Small design decisions can make a big difference in how your
            content looks and communicates.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {designTips.map((tip) => {
            const Icon = tip.icon;

            return (
              <div
                key={tip.number}
                className="flex gap-5 rounded-2xl bg-white p-7 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-brand">
                  <Icon size={24} />
                </div>

                <div>
                  <p className="text-sm font-bold text-brand">
                    TIP {tip.number}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-brand-dark">
                    {tip.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    {tip.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Tools;
