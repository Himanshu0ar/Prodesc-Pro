import { Heart, Code } from "lucide-react";
const Footer = () => {
  return <footer className="bg-primary text-primary-foreground py-8 border-t border-primary-light/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-start gap-1 text-sm">
            <span>© 2024 Prodesc Pro. All rights reserved.</span>
            <span className="text-primary-foreground/80">Developed By Chaos_Immortal</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <span>Professional SEO Content Generation Platform</span>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;