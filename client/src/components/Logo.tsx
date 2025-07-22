import logoMain from "@assets/Logo_1753195722013.png";
import logoVariant2 from "@assets/Logo varience 2_1753195722032.png";
import logoVariant4 from "@assets/Logo varience 4_1753195722032.png";
import logoVariant5 from "@assets/Logo varience 5_1753195722032.png";
import { cn } from "@/lib/utils";

export type LogoVariant = "main" | "variant2" | "variant4" | "variant5" | "text" | "auto";
export type BackgroundTheme = "light" | "dark" | "gradient" | "auto";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  backgroundTheme?: BackgroundTheme;
}

const sizeClasses = {
  sm: "h-8 w-auto",
  md: "h-10 w-auto",
  lg: "h-12 w-auto",
  xl: "h-16 w-auto",
};

export function Logo({ 
  variant = "auto", 
  className, 
  showText = true,
  size = "md",
  backgroundTheme = "auto"
}: LogoProps) {
  // Auto-detect the best variant based on background theme
  let selectedVariant = variant;
  
  if (variant === "auto") {
    if (backgroundTheme === "dark") {
      // Use white text logo for dark backgrounds
      selectedVariant = "variant2";
    } else if (backgroundTheme === "light") {
      // Use gold text logo for light backgrounds
      selectedVariant = "variant5";
    } else if (backgroundTheme === "gradient") {
      // Use white text logo for gradient backgrounds (usually colorful)
      selectedVariant = "variant2";
    } else {
      // Default to variant2 (white text) which works on most backgrounds
      selectedVariant = "variant2";
    }
  }

  const logoSrc = {
    main: logoMain,
    variant2: logoVariant2,
    variant4: logoVariant4,
    variant5: logoVariant5,
    text: logoVariant2,
    auto: logoVariant2, // Fallback
  }[selectedVariant];

  // For icon-only mode, use the main logo (gold icon)
  if (!showText) {
    return (
      <img
        src={logoMain}
        alt="MyBlak"
        className={cn(sizeClasses[size], className)}
      />
    );
  }

  // For text variants, show the full logo
  return (
    <img
      src={logoSrc}
      alt="MyBlak"
      className={cn(sizeClasses[size], className)}
    />
  );
}

// Export specific logo components for common use cases
export function MyBlakLogo({ 
  className, 
  size = "md",
  backgroundTheme = "auto" 
}: Omit<LogoProps, "variant">) {
  return <Logo variant="auto" className={className} size={size} backgroundTheme={backgroundTheme} />;
}

export function MyBlakIcon({ className, size = "md" }: Omit<LogoProps, "variant">) {
  return <Logo variant="main" className={className} size={size} showText={false} />;
}

// Specific variants for different backgrounds
export function MyBlakLogoLight({ className, size = "md" }: Omit<LogoProps, "variant" | "backgroundTheme">) {
  return <Logo variant="variant5" className={className} size={size} />;
}

export function MyBlakLogoDark({ className, size = "md" }: Omit<LogoProps, "variant" | "backgroundTheme">) {
  return <Logo variant="variant2" className={className} size={size} />;
}