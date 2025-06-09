interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className = "", size = 40 }: LogoProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Globo de diálogo principal */}
      <ellipse
        cx="35"
        cy="50"
        rx="28"
        ry="20"
        fill="#87CEEB"
        opacity="0.9"
      />
      
      {/* Globo de diálogo secundario */}
      <ellipse
        cx="55"
        cy="65"
        rx="20"
        ry="15"
        fill="#87CEEB"
        opacity="0.7"
      />
      
      {/* Cola del globo de diálogo */}
      <path
        d="M25 65 L15 75 L25 70 Z"
        fill="#87CEEB"
        opacity="0.9"
      />
      
      {/* Puntos suspensivos en el globo principal */}
      <circle cx="28" cy="50" r="2" fill="#4682B4" opacity="0.8" />
      <circle cx="35" cy="50" r="2" fill="#4682B4" opacity="0.8" />
      <circle cx="42" cy="50" r="2" fill="#4682B4" opacity="0.8" />
    </svg>
  );
}