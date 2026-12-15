
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Palette,
  Type,
  Presentation,
  Camera,
  ArrowRight,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

function Resources() {
  const [activeArticle, setActiveArticle] = useState(null);

  const articles = [
    {
      id: 1,
      category: "Color Theory",
      title: "Basic Color Theory for Beginners",
      description:
        "Learn how colors work together and how to choose a color palette for your design projects.",
      readTime: "5 min read",
      icon: Palette,
      color: "bg-blue-100 text-blue-700",
      introduction:
        "Color is one of the most important elements of visual design. The right color combination can communicate emotions, create visual interest, and help people recognize a brand.",
      sections: [
        {
          heading: "Understand the Color Wheel",
          content:
            "The color wheel organizes colors by their relationships. Primary colors are red, yellow, and blue. Secondary colors are created by mixing primary colors, while tertiary colors combine primary and secondary colors.",
        },
        {
          heading: "Explore Color Combinations",
          content:
            "Complementary colors sit opposite each other on the color wheel and create strong contrast. Analogous colors sit next to each other and create a more harmonious appearance. Monochromatic palettes use different shades and tones of one color.",
        },
        {
          heading: "Consider Color Meaning",
          content:
            "Different colors can create different impressions. Blue is often associated with trust and professionalism, while yellow can communicate energy and optimism. Consider your audience and message before selecting colors.",
        },
      ],
      tips: [
        "Start with two or three main colors.",
        "Make sure text is easy to read against its background.",
        "Use accent colors to highlight important information.",
      ],
      link: "/tools",
      linkText: "Try the Color Palette Generator",
    },
    {
      id: 2,
      category: "Typography",
      title: "How to Choose the Right Fonts",
      description:
        "Discover how typography improves readability, visual hierarchy, and the overall appearance of a design.",
      readTime: "4 min read",
      icon: Type,
      color: "bg-purple-100 text-purple-700",
      introduction:
        "Typography is the art of arranging text to make information clear and visually appealing. Choosing the right fonts helps people understand your message and creates a consistent design style.",
      sections: [
        {
          heading: "Understand Font Categories",
          content:
            "Serif fonts have small decorative strokes at the ends of letters. Sans-serif fonts have a simpler appearance. Display fonts are often used for attention-grabbing headlines, while script fonts can add a handwritten style.",
        },
        {
          heading: "Create Visual Hierarchy",
          content:
            "Use font size, weight, and spacing to show which information is most important. Headlines should stand out, while body text should remain comfortable to read.",
        },
        {
          heading: "Limit the Number of Fonts",
          content:
            "Using too many typefaces can make a design look inconsistent. A simple approach is to choose one font for headings and another for body text.",
        },
      ],
      tips: [
        "Choose readable fonts for paragraphs.",
        "Use font size and weight to create hierarchy.",
        "Keep font combinations consistent across your design.",
      ],
      link: "/tools",
      linkText: "Explore Font Pairing Ideas",
    },
    {
      id: 3,
      category: "Presentation Design",
      title: "Tips for Creating Better Presentations",
      description:
        "Make your presentations easier to follow with clear layouts, readable text, and meaningful visuals.",
      readTime: "6 min read",
      icon: Presentation,
      color: "bg-orange-100 text-orange-700",
      introduction:
        "A good presentation communicates ideas clearly. Attractive visuals are helpful, but the most important goal is to help your audience understand and remember your message.",
      sections: [
        {
          heading: "Keep Each Slide Focused",
          content:
            "Give every slide one main idea. Avoid putting too much information on a single slide. Use short sentences and highlight only the most important points.",
        },
        {
          heading: "Use Visuals to Support Your Message",
          content:
            "Images, diagrams, icons, and charts can explain information more effectively than long paragraphs. Choose visuals that support the topic instead of adding decoration without purpose.",
        },
        {
          heading: "Maintain a Consistent Style",
          content:
            "Use consistent colors, fonts, spacing, and layouts throughout your presentation. This creates a professional appearance and makes the presentation easier to follow.",
        },
      ],
      tips: [
        "Use clear and meaningful slide titles.",
        "Choose readable font sizes.",
        "Avoid unnecessary animations and decorations.",
      ],
      link: "/templates",
      linkText: "Explore Presentation Templates",
    },
    {
      id: 4,
      category: "Social Media Design",
      title: "How to Create Consistent Social Media Designs",
      description:
        "Learn how to create recognizable social media content using colors, typography, and visual consistency.",
      readTime: "5 min read",
      icon: Camera,
      color: "bg-pink-100 text-pink-700",
      introduction:
        "Consistent visual content helps an audience recognize a brand across social media platforms. A clear design style makes content look more organized and helps communicate brand identity.",
      sections: [
        {
          heading: "Establish a Visual Identity",
          content:
            "Start by selecting brand colors, fonts, and a visual style. Reusing these elements helps create a recognizable appearance across different posts.",
        },
        {
          heading: "Design for Your Audience",
          content:
            "Consider who will view your content and what information they need. Keep messages direct and use visuals that are appropriate for the audience and platform.",
        },
        {
          heading: "Use Consistent Templates",
          content:
            "Create reusable layouts for announcements, promotions, tips, and educational posts. Templates can make your content production more organized and efficient.",
        },
      ],
      tips: [
        "Use a consistent brand color palette.",
        "Keep your logo and visual elements consistent.",
        "Adapt your design to each platform's format.",
      ],
      link: "/templates",
      linkText: "Explore Social Media Templates",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="bg-brand px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <BookOpen size={30} />
          </div>

          <p className="mt-5 font-semibold tracking-widest text-blue-200">
            LEARN · EXPLORE · CREATE
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Creative Resources & Design Guides
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Explore practical design guides, learn creative fundamentals,
            and discover useful tips to improve your visual content.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="max-w-3xl">
          <p className="font-semibold tracking-widest text-brand">
            DESIGN KNOWLEDGE
          </p>

          <h2 className="mt-3 text-3xl font-bold text-brand-dark">
            Learn Something New Today
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Whether you are a beginner or someone who already enjoys
            designing, these resources can help you understand important
            design principles and apply them to your creative projects.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-7 md:grid-cols-2">
          {articles.map((article) => {
            const Icon = article.icon;
            const isExpanded = activeArticle === article.id;

            return (
              <article
                key={article.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-lg"
              >
                <div className="p-7 md:p-8">
                  <div className="flex items-center justify-between">
                    <div className={`rounded-xl p-3 ${article.color}`}>
                      <Icon size={25} />
                    </div>

                    <span className="rounded-full bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600">
                      {article.category}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-sm text-gray-400">
                    <Clock size={15} />
                    {article.readTime}
                  </div>

                  <h2 className="mt-3 text-2xl font-bold leading-snug text-brand-dark">
                    {article.title}
                  </h2>

                  <p className="mt-4 leading-7 text-gray-600">
                    {article.description}
                  </p>

                  <button
                    onClick={() =>
                      setActiveArticle(isExpanded ? null : article.id)
                    }
                    className="mt-6 flex w-full items-center justify-between border-t border-gray-100 pt-5 font-semibold text-brand transition hover:text-brand-dark"
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? "Close Article" : "Read Article"}

                    {isExpanded ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-5 border-t border-gray-100 pt-6">
                      <p className="leading-7 text-gray-600">
                        {article.introduction}
                      </p>

                      {article.sections.map((section) => (
                        <div key={section.heading} className="mt-6">
                          <h3 className="text-lg font-bold text-brand-dark">
                            {section.heading}
                          </h3>

                          <p className="mt-2 leading-7 text-gray-600">
                            {section.content}
                          </p>
                        </div>
                      ))}

                      <div className="mt-6 rounded-xl bg-blue-50 p-5">
                        <h3 className="font-bold text-brand-dark">
                          Quick Design Tips
                        </h3>

                        <ul className="mt-3 space-y-3">
                          {article.tips.map((tip) => (
                            <li
                              key={tip}
                              className="flex gap-2 text-sm leading-6 text-gray-600"
                            >
                              <span className="font-bold text-brand">✓</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        to={article.link}
                        className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:gap-3"
                      >
                        {article.linkText}
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-50 px-8 py-14 text-center">
          <BookOpen className="mx-auto text-brand" size={35} />

          <h2 className="mt-5 text-3xl font-bold text-brand-dark">
            Keep Learning. Keep Creating.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Put what you learn into practice. Explore creative templates
            and discover useful tools to support your next project.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 font-semibold text-white hover:bg-brand-dark"
            >
              Explore Templates
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/tools"
              className="rounded-full border border-brand px-7 py-3 font-semibold text-brand hover:bg-white"
            >
              Design Tools
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Resources;
