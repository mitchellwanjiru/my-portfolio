import React from 'react';
import { cn } from '../lib/utils';

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: React.ReactNode;
  showRadialGradient?: boolean;
}

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <main className="w-full">
      <div
        className={cn(
          "relative flex flex-col min-h-screen items-center justify-center bg-[#0a0a0a] text-white transition-bg",
          className
        )}
        {...props}
      >
        {/* GPU-composited aurora effect (no background-attachment:fixed or per-frame repaints) */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 overflow-hidden",
            showRadialGradient &&
              "[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_75%)]"
          )}
        >
          <div
            className="absolute -inset-[15%] w-[140%] h-[130%] opacity-30 blur-2xl will-change-transform animate-aurora motion-reduce:animate-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(100deg, rgba(139,92,246,0.45) 10%, rgba(236,72,153,0.4) 16%, rgba(167,139,250,0.4) 22%, rgba(244,114,182,0.35) 28%, rgba(124,58,237,0.45) 34%)",
              backgroundSize: "150% 150%",
              transform: "translateZ(0)",
            }}
          />
        </div>
        {children}
      </div>
    </main>
  );
};