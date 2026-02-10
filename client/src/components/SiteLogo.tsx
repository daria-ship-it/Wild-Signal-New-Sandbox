import { Link } from "wouter";
import logoImage from '@assets/Frame_1321317143_1770693622533.png';

interface SiteLogoProps {
  className?: string;
}

export function SiteLogo({ className = "" }: SiteLogoProps) {
  return (
    <Link href="/">
      <img 
        src={logoImage} 
        alt="Wild Signal - Home" 
        className={`w-10 h-10 cursor-pointer hover:drop-shadow-[0_0_12px_rgba(232,132,107,0.8)] transition-all duration-300 ${className}`}
        style={{
          filter: 'drop-shadow(0 0 6px rgba(232, 132, 107, 0.4))',
        }}
        data-testid="logo-home-link"
      />
    </Link>
  );
}
