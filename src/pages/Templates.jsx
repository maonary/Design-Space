
import { useState } from "react";
import { Search, Presentation, Camera, FileText, Briefcase, GraduationCap } from "lucide-react";

function Templates() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Presentations",
    "Social Media",
    "Marketing",
    "Business",
    "Education",
  ];

  const templates = [
    {
      id: 1,
      title: "Modern Business Presentation",
      category: "Presentations",
      description: "A clean presentation layout for professional ideas.",
      icon: Presentation,
      color: "from-blue-500 to-indigo-700",
      label: "BUSINESS IDEAS",
    },
    {
      id: 2,
      title: "Creative Instagram Post",
      category: "Social Media",
      description: "Make your social media content more engaging.",
      icon: Camera,
      color: "from-pink-400 to-purple-600",
      label: "SOCIAL MEDIA",
    },
    {
      id: 3,
      title: "Minimalist Marketing Poster",
      category: "Marketing",
      description: "A simple poster concept for promoting products.",
      icon: FileText,
      color: "from-orange-400 to-red-500",
      label: "MAKE AN IMPACT",
    },
    {
      id: 4,
      title: "Professional Business Profile",
      category: "Business",
      description: "Present your business with a clear visual identity.",
      icon: Briefcase,
      color: "from-teal-400 to-cyan-700",
      label: "YOUR BRAND",
    },
    {
      id: 5,
      title: "Student Project Presentation",
      category: "Education",
      description: "Organize your research and school projects clearly.",
      icon: GraduationCap,
      color: "from-violet-400 to-purple-700",
      label: "LEARN & GROW",
    },
    {
      id: 6,
      title: "Creative Pitch Deck",
      category: "Presentations",
      description: "Introduce your ideas with a modern pitch deck.",
      icon: Presentation,
      color: "from-sky-400 to-blue-700",
      label: "YOUR NEXT IDEA",
    },
  ];

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.title.toLowerCase().includes(search.toLowerCase()) ||
      template.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || template.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="bg-brand px-6 py-20 text-center text-white">
        <p className="font-semibold tracking-widest text-blue-200">
          EXPLORE YOUR CREATIVITY
        </p>

        <h1 className="mt-4 text-4xl font-bold md:text-5xl">
          Discover Creative Templates
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
          Explore design ideas and find inspiration for presentations,
          social media, marketing, and more.
        </p>
      </section>

      {/* Search and Categories */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-4 shadow-sm focus-within:border-brand">
            <Search className="text-gray-400" size={21} />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates..."
              className="w-full bg-transparent text-gray-700 outline-none"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-brand text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-brand hover:text-brand"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Template Results */}
        <div className="mt-12 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-brand-dark">
            Explore Templates
          </h2>

          <p className="text-sm text-gray-500">
            {filteredTemplates.length} results
          </p>
        </div>

        <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((template) => {
            const Icon = template.icon;

            return (
              <div
                key={template.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`flex h-64 items-center justify-center bg-gradient-to-br ${template.color}`}
                >
                  <div className="flex h-40 w-64 flex-col justify-between rounded-xl bg-white p-5 shadow-xl">
                    <div className="w-fit rounded-lg bg-blue-50 p-3 text-brand">
                      <Icon size={25} />
                    </div>

                    <div>
                      <p className="text-xs font-semibold tracking-widest text-gray-400">
                        DESIGNSPACE
                      </p>

                      <h3 className="mt-2 text-xl font-bold text-brand-dark">
                        {template.label}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                    {template.category}
                  </span>

                  <h3 className="mt-2 text-lg font-bold text-brand-dark">
                    {template.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {template.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="py-20 text-center">
            <Search className="mx-auto text-gray-300" size={40} />
            <h3 className="mt-4 text-xl font-bold text-brand-dark">
              No templates found
            </h3>
            <p className="mt-2 text-gray-500">
              Try another keyword or category.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Templates;
