import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-secondary text-white py-16">
      <div className="container mx-auto px-6 text-center">
        
        <div className="flex justify-center mb-8">
          <div className="flex flex-col items-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary mb-4">
              <path d="M12 2C12 2 15 7 15 11C15 15 12 20 12 20C12 20 9 15 9 11C9 7 12 2 12 2Z" fill="currentColor" fillOpacity="0.2"/>
              <path d="M12 2C12 2 19 9 19 14C19 18 12 20 12 20" />
              <path d="M12 2C12 2 5 9 5 14C5 18 12 20 12 20" />
            </svg>
            <span className="font-serif font-bold text-2xl tracking-wider text-white">
              ISKCON TRIVANDRUM
            </span>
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
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-primary transition-colors text-white">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-primary transition-colors text-white">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-primary transition-colors text-white">
            <Youtube className="w-5 h-5" />
          </a>
          <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-primary transition-colors text-white">
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>

        <div className="border-t border-white/10 pt-8 text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} ISKCON Trivandrum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
