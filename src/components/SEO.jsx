
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageSEO = {
  "/": {
    title: "DesignSpace | Creative Templates & Design Tools",
    description:
      "Explore creative design templates, simple online design tools, color palettes, and practical design guides with DesignSpace.",
  },
  "/templates": {
    title: "Design Templates for Presentations & Social Media | DesignSpace",
    description:
      "Explore creative templates for presentations, social media, marketing, and business projects with DesignSpace.",
  },
  "/tools": {
    title: "Online Design Tools & Color Palette Generator | DesignSpace",
    description:
      "Explore a color palette generator, font pairing ideas, and practical design tips to support your creative projects.",
  },
  "/about": {
    title: "About DesignSpace | Making Creativity Accessible",
    description:
      "Discover the DesignSpace story, mission, vision, and values behind our creative design platform.",
  },
  "/resources": {
    title: "Design Resources & Creative Guides | DesignSpace",
    description:
      "Learn about color theory, typography, presentation design, and social media design through practical guides.",
  },
  "/contact": {
    title: "Contact DesignSpace | Questions & Feedback",
    description:
      "Contact DesignSpace to share your questions, suggestions, feedback, and creative ideas.",
  },
};

function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const currentPage = pageSEO[pathname] || {
      title: "DesignSpace | Creative Design Resources",
      description:
        "Explore creative design templates, tools, and educational resources with DesignSpace.",
    };

    const canonicalURL = `${window.location.origin}${pathname}`;

    document.title = currentPage.title;

    // Create or update meta tags
    const updateMeta = (attribute, key, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // Basic SEO metadata
    updateMeta("name", "description", currentPage.description);
    updateMeta("name", "robots", "index, follow");

    // Open Graph metadata for social sharing
    updateMeta("property", "og:title", currentPage.title);
    updateMeta("property", "og:description", currentPage.description);
    updateMeta("property", "og:type", "website");
    updateMeta("property", "og:url", canonicalURL);
    updateMeta("property", "og:site_name", "DesignSpace");

    // Twitter sharing metadata
    updateMeta("name", "twitter:card", "summary");
    updateMeta("name", "twitter:title", currentPage.title);
    updateMeta("name", "twitter:description", currentPage.description);

    // Canonical URL
    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", canonicalURL);

    // Website structured data (homepage only)
    let schema = document.getElementById("designspace-website-schema");

    if (pathname === "/") {
      if (!schema) {
        schema = document.createElement("script");
        schema.type = "application/ld+json";
        schema.id = "designspace-website-schema";
        document.head.appendChild(schema);
      }

      schema.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "DesignSpace",
        alternateName: "Design Space",
        url: `${window.location.origin}/`,
      });
    } else if (schema) {
      schema.remove();
    }
  }, [pathname]);

  return null;
}

export default SEO;
