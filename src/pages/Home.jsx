
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Presentation,
  Camera,
  FileText,
  Palette,
  Zap,
  LayoutTemplate,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

function Home() {
  const templates = [
    {
      title: "Presentation Design",
      category: "Education & Business",
      icon: Presentation,
      color: "bg-blue-100 text-blue-700",
      preview: "bg-gradient-to-br from-blue-500 to-indigo-700",
      label: "PRESENT YOUR IDEAS",
    },
    {
      title: "Social Media Posts",
      category: "Social Media",
      icon: Camera,
      color: "bg-pink-100 text-pink-700",
      preview: "bg-gradient-to-br from-pink-400 to-purple-600",
      label: "MAKE IT SOCIAL",
    },
    {
      title: "Posters & Flyers",
      category: "Marketing",
      icon: FileText,
      color: "bg-orange-100 text-orange-700",
      preview: "bg-gradient-to-br from-orange-400 to-red-500",
      label: "MAKE AN IMPACT",
    },
  ];

  const benefits = [
    {
      icon: LayoutTemplate,
      title: "Ready-to-Use Templates",
      description:
        "Start with customizable templates that help you save time and effort.",
    },
    {
      icon: Zap,
      title: "Simple and Easy",
      description:
        "Explore useful design resources without needing advanced design skills.",
    },
    {
      icon: Sparkles,
      title: "Creative Freedom",
      description:
        "Discover ideas, colors, and styles to express your creativity.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="overflow-hidden bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-brand">
              <Sparkles size={16} />
              Your creative journey starts here
            </div>

            <h1 className="text-5xl leading-tight font-bold tracking-tight text-brand-dark md:text-6xl">
              Turn Your Ideas Into
              <span className="text-brand"> Beautiful Designs.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
              Discover creative templates, explore design resources, and bring
              your ideas to life with DesignSpace. Simple design starts here.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/templates"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-white transition hover:bg-brand-dark"
              >
                Explore Templates
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/about"
                className="rounded-full border border-brand px-7 py-4 font-semibold text-brand transition hover:bg-blue-50"
              >
                Discover More
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-brand" />
                Easy to explore
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-brand" />
                Creative inspiration
              </span>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-blue-200/60 blur-3xl" />
            <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-purple-200/60 blur-3xl" />

            <div className="relative rounded-3xl border border-white bg-white p-5 shadow-2xl shadow-blue-900/10">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    DESIGN YOUR WAY
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-brand-dark">
                    Creative Inspiration
                  </h3>
                </div>
                <div className="rounded-xl bg-blue-100 p-3 text-brand">
                  <Palette size={24} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex h-48 flex-col justify-between rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-800 p-5 text-white">
                  <Sparkles size={25} />
                  <div>
                    <p className="text-xs tracking-widest">CREATE</p>
                    <h3 className="mt-1 text-2xl font-bold">
                      Your Next Idea
                    </h3>
                  </div>
                </div>

                <div className="flex h-48 flex-col justify-between rounded-2xl bg-gradient-to-br from-orange-300 to-pink-500 p-5 text-white">
                  <Palette size={25} />
                  <div>
                    <p className="text-xs tracking-widest">EXPLORE</p>
                    <h3 className="mt-1 text-2xl font-bold">
                      New Colors
                    </h3>
                  </div>
                </div>

                <div className="col-span-2 rounded-2xl bg-blue-50 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">
                        FIND YOUR INSPIRATION
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-brand-dark">
                        Make Something Amazing
                      </h3>
                    </div>
                    <div className="rounded-xl bg-white p-3 text-brand shadow-sm">
                      <LayoutTemplate size={25} />
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-center text-sm text-gray-400">
                Your ideas. Your space. Your design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Templates */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-semibold text-brand">EXPLORE AND CREATE</p>
              <h2 className="mt-2 text-3xl font-bold text-brand-dark md:text-4xl">
                Discover Creative Templates
              </h2>
              <p className="mt-3 text-gray-600">
                Find inspiration for your next creative project.
              </p>
            </div>

            <Link
              to="/templates"
              className="flex items-center gap-2 font-semibold text-brand hover:gap-3"
            >
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {templates.map((template) => {
              const Icon = template.icon;

              return (
                <Link
                  to="/templates"
                  key={template.title}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className={`flex h-64 items-center justify-center ${template.preview}`}>
                    <div className="flex h-40 w-64 flex-col justify-between rounded-xl bg-white/95 p-5 shadow-xl transition group-hover:scale-105">
                      <div className={`w-fit rounded-lg p-2 ${template.color}`}>
                        <Icon size={24} />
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
                    <div className="flex items-center gap-2">
                      <Icon size={19} className="text-brand" />
                      <h3 className="font-bold text-brand-dark">
                        {template.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm text-gray-500">
                      {template.category}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-background px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-semibold text-brand">WHY DESIGNSPACE?</p>
            <h2 className="mt-2 text-3xl font-bold text-brand-dark md:text-4xl">
              Everything You Need to Get Inspired
            </h2>
            <p className="mt-4 text-gray-600">
              We make exploring creativity simple, accessible, and enjoyable.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-brand">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-brand-dark">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 leading-7 text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand px-8 py-16 text-center text-white md:px-16">
          <Sparkles className="mx-auto mb-5" size={35} />
          <h2 className="text-3xl font-bold md:text-5xl">
            Ready to Bring Your Ideas to Life?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Explore creative resources and discover new possibilities with
            DesignSpace. Your next great design starts here.
          </p>
          <Link
            to="/templates"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-brand transition hover:bg-blue-50"
          >
            Start Exploring <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
