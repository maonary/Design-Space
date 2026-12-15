
import { Link } from "react-router-dom";
import { Palette, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <Palette size={26} />
              <span className="text-2xl font-bold">DesignSpace</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-blue-100">
              Your ideas. Your space. Your design. Explore creative templates
              and simple tools to bring your ideas to life.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <div className="flex flex-col gap-3 text-sm text-blue-100">
              <Link to="/" className="hover:text-white">Home</Link>
              <Link to="/templates" className="hover:text-white">Templates</Link>
              <Link to="/tools" className="hover:text-white">Design Tools</Link>
              <Link to="/about" className="hover:text-white">About Us</Link>
              <Link to="/resources" className="hover:text-white">Resources</Link>
              <Link to="/contact" className="hover:text-white">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Get in Touch</h3>
            <p className="flex items-center gap-2 text-sm text-blue-100">
              <Mail size={18} />
              hello@designspace.com
            </p>
            <p className="mt-4 text-sm leading-7 text-blue-100">
              Have a creative idea? We'd love to hear from you.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-6 text-center text-sm text-blue-200">
          © {new Date().getFullYear()} DesignSpace. All rights reserved.
          <p className="mt-2">
            An independent student project for educational purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
