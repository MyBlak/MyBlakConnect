import logoMain from "@assets/Logo_1753195722013.png";
import logoVariant2 from "@assets/Logo varience 2_1753195722032.png";
import logoVariant4 from "@assets/Logo varience 4_1753195722032.png";
import logoVariant5 from "@assets/Logo varience 5_1753195722032.png";
import { cn } from "@/lib/utils";

export type LogoVariant = "main" | "variant2" | "variant4" | "variant5" | "text";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeClasses = {
  sm: "h-8 w-auto",
  md: "h-10 w-auto",
  lg: "h-12 w-auto",
  xl: "h-16 w-auto",
};

export function Logo({ 
  variant = "variant2", 
  className, 
  showText = true,
  size = "md" 
}: LogoProps) {
  const logoSrc = {
    main: logoMain,
    variant2: logoVariant2,
    variant4: logoVariant4,
    variant5: logoVariant5,
    text: logoVariant2, // Default to variant2 for text version
  }[variant];

  // For text variant, always show the full logo with "myblak" text
  if (variant === "text" || showText) {
    return (
      <img
        src={logoVariant2}
        alt="MyBlak"
        className={cn(sizeClasses[size], className)}
      />
    );
  }

  // For non-text variants, show just the icon
  return (
    <img
      src={logoSrc}
      alt="MyBlak"
      className={cn(sizeClasses[size], className)}
    />
  );
}

// Export specific logo components for common use cases
export function MyBlakLogo({ className, size = "md" }: Omit<LogoProps, "variant">) {
  return <Logo variant="variant2" className={className} size={size} />;
}

export function MyBlakIcon({ className, size = "md" }: Omit<LogoProps, "variant">) {
  return <Logo variant="main" className={className} size={size} showText={false} />;
}