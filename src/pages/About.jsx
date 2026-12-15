
import {
  Target,
  Eye,
  Heart,
  Lightbulb,
  Users,
  Sparkles,
  Palette,
} from "lucide-react";

function About() {
  const values = [
    {
      icon: Users,
      title: "Accessibility",
      description:
        "Everyone should have the opportunity to explore creativity, regardless of their design experience.",
    },
    {
      icon: Lightbulb,
      title: "Simplicity",
      description:
        "We make design resources easy to understand, explore, and use.",
    },
    {
      icon: Sparkles,
      title: "Creativity",
      description:
        "We encourage people to express their ideas and discover new creative possibilities.",
    },
    {
      icon: Heart,
      title: "User-Focused",
      description:
        "We put people's needs first by creating a helpful and enjoyable design experience.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-brand px-6 py-24 text-center text-white">
        <p className="font-semibold tracking-widest text-blue-200">
          GET TO KNOW US
        </p>

        <h1 className="mt-4 text-4xl font-bold md:text-6xl">
          Creativity Starts With an Idea
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100">
          DesignSpace helps individuals and businesses explore design ideas,
          discover useful resources, and turn their imagination into visual
          content.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="font-semibold tracking-widest text-brand">
            OUR STORY
          </p>

          <h2 className="mt-3 text-3xl font-bold text-brand-dark md:text-4xl">
            Making Creativity More Accessible
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Great ideas can come from anyone, but turning those ideas into
            attractive visual content can sometimes feel difficult.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            DesignSpace was created around a simple idea: make exploring
            design easier for everyone. We bring together customizable
            templates, creative resources, and simple design tools in one
            convenient place.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Whether you are a student preparing a presentation, a business
            owner promoting a product, or a content creator sharing ideas,
            DesignSpace aims to help you take the next creative step.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-xl">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex h-48 flex-col justify-between rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-800 p-5 text-white">
              <Palette size={30} />
              <h3 className="text-2xl font-bold">Explore Colors</h3>
            </div>

            <div className="flex h-48 flex-col justify-between rounded-2xl bg-gradient-to-br from-purple-400 to-pink-600 p-5 text-white">
              <Sparkles size={30} />
              <h3 className="text-2xl font-bold">Find Ideas</h3>
            </div>

            <div className="col-span-2 rounded-2xl bg-blue-50 p-6">
              <h3 className="text-xl font-bold text-brand-dark">
                Turn Imagination Into Design
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Discover resources that support your creative journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-semibold tracking-widest text-brand">
              OUR PURPOSE
            </p>
            <h2 className="mt-3 text-3xl font-bold text-brand-dark md:text-4xl">
              What We Believe In
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div className="rounded-3xl bg-brand p-9 text-white">
              <Target size={32} />
              <h3 className="mt-7 text-2xl font-bold">Our Mission</h3>
              <p className="mt-4 leading-8 text-blue-100">
                To empower individuals and businesses to turn their ideas
                into visual content through easy-to-explore design resources,
                customizable templates, and simple creative tools.
              </p>
            </div>

            <div className="rounded-3xl bg-blue-50 p-9">
              <Eye size={32} className="text-brand" />
              <h3 className="mt-7 text-2xl font-bold text-brand-dark">
                Our Vision
              </h3>
              <p className="mt-4 leading-8 text-gray-600">
                To make visual creativity accessible to everyone through
                simple and flexible digital design solutions, encouraging
                people to express their ideas with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="font-semibold tracking-widest text-brand">
            OUR CORE VALUES
          </p>
          <h2 className="mt-3 text-3xl font-bold text-brand-dark md:text-4xl">
            What Makes DesignSpace Different
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div
                key={value.title}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-brand">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-brand-dark">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-background px-8 py-14 text-center">
          <Sparkles className="mx-auto text-brand" size={36} />
          <h2 className="mt-5 text-3xl font-bold text-brand-dark md:text-4xl">
            Your Ideas Deserve to Be Seen
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
            Every great design begins with an idea. Explore DesignSpace and
            discover new ways to bring yours to life.
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;
