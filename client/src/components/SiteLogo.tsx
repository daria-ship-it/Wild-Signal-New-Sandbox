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
        className={`w-[52px] h-[52px] md:w-[62px] md:h-[62px] cursor-pointer hover:drop-shadow-[0_0_12px_rgba(232,132,107,0.8)] transition-all duration-300 ${className}`}
        style={{
          filter: 'drop-shadow(0 0 10px rgba(78, 205, 196, 0.5))',
        }}
        data-testid="logo-home-link"
      />
    </Link>
  );
}
