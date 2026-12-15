
import { useState } from "react";
import {
  Mail,
  MessageCircle,
  Send,
  Palette,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="bg-brand px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <MessageCircle size={30} />
          </div>

          <p className="mt-5 font-semibold tracking-widest text-blue-200">
            WE'D LOVE TO HEAR FROM YOU
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Let's Start a Conversation
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Have a question, suggestion, or creative idea? Send us a message.
            We'd love to hear what you think about DesignSpace.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-5">
        {/* Contact Information */}
        <div className="md:col-span-2">
          <p className="font-semibold tracking-widest text-brand">
            GET IN TOUCH
          </p>

          <h2 className="mt-3 text-3xl font-bold text-brand-dark">
            We're Here to Help
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Whether you want to learn more about our platform, share feedback,
            or discuss a collaboration, feel free to reach out.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-brand">
                <Mail size={23} />
              </div>

              <div>
                <h3 className="font-bold text-brand-dark">
                  Email Us
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  hello@designspace.com
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-brand">
                <MessageCircle size={23} />
              </div>

              <div>
                <h3 className="font-bold text-brand-dark">
                  General Inquiries
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Questions, suggestions, and feedback.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-brand">
                <Palette size={23} />
              </div>

              <div>
                <h3 className="font-bold text-brand-dark">
                  Creative Ideas
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Share your thoughts about design and creativity.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-brand p-7 text-white">
            <Palette size={28} />

            <h3 className="mt-4 text-xl font-bold">
              Let's Create Something Great
            </h3>

            <p className="mt-3 text-sm leading-7 text-blue-100">
              Every great idea starts with a conversation. Your feedback
              helps us make DesignSpace better.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm md:col-span-3 md:p-10">
          <h2 className="text-2xl font-bold text-brand-dark">
            Send Us a Message
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Fill in the form below and share your message with us.
          </p>

          {submitted && (
            <div className="mt-6 flex gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
              <CheckCircle2 size={22} className="shrink-0" />
              <div>
                <p className="font-semibold">Thank you for your message!</p>
                <p className="mt-1 text-sm">
                  This is a demonstration form. Your message has not been
                  sent or stored.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-brand-dark"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-brand-dark"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-semibold text-brand-dark"
              >
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What is your message about?"
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-semibold text-brand-dark"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Write your message here..."
                required
                className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-brand focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-white transition hover:bg-brand-dark sm:w-auto"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-50 px-8 py-12 text-center">
          <h2 className="text-3xl font-bold text-brand-dark">
            Keep Exploring DesignSpace
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">
            Discover creative templates and helpful tools to bring your
            imagination to life.
          </p>

          <Link
            to="/templates"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-brand-dark"
          >
            Explore Templates
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Contact;

