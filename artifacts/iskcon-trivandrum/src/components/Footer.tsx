import { MapPin, Phone, Mail, Facebook, Twitter, Youtube } from "lucide-react";
import iskconLogo from "@assets/image-removebg-preview_1777306505778.png";

export default function Footer() {
  return (
    <footer id="contact" className="bg-secondary text-white py-16">
      <div className="container mx-auto px-6 text-center">

        <div className="flex justify-center mb-8">
          <div className="flex flex-col items-center">
            <div className="rounded-full bg-[#fdf6e8] p-5 shadow-2xl ring-2 ring-primary/40 mb-4">
              <img
                src={iskconLogo}
                alt="ISKCON Trivandrum Kudappanakunnu"
                className="w-28 h-28 md:w-36 md:h-36 object-contain"
                data-testid="img-footer-logo"
              />
            </div>
          </div>
        </div>

        <div className="max-w-xl mx-auto space-y-4 text-white/80 font-medium mb-12">
          <p className="flex items-start justify-center gap-2">
            <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <span>Near Kruh Bhavan, MLA Road, Kudappanakunnu, Pottoradadu, Thiruvananthapuram - 695 043</span>
          </p>
          <p className="flex items-center justify-center gap-2">
            <Phone className="w-5 h-5 text-primary shrink-0" />
            <span>+91 6235401000</span>
          </p>
          <p className="flex items-center justify-center gap-2">
            <Mail className="w-5 h-5 text-primary shrink-0" />
            <span>manoharguntu108@gmail.com</span>
          </p>
        </div>

        <div className="flex items-center justify-center gap-6 mb-12">
          <a
            href="https://www.facebook.com/manohargauradas"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="p-3 rounded-full bg-white/5 hover:bg-primary transition-colors text-white"
            data-testid="link-facebook"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com/manohargauradas"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="p-3 rounded-full bg-white/5 hover:bg-primary transition-colors text-white"
            data-testid="link-twitter"
          >
            <Twitter className="w-5 h-5" />
          </a>
          <a
            href="https://www.youtube.com/channel/UCMKcvNdZkcWluNLoBdtU_-A"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="p-3 rounded-full bg-white/5 hover:bg-primary transition-colors text-white"
            data-testid="link-youtube"
          >
            <Youtube className="w-5 h-5" />
          </a>
        </div>

        <div className="border-t border-white/10 pt-8 text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} ISKCON Trivandrum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
