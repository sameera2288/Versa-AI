import { useTheme } from "@/lib/theme-provider";

export function SpaceBackground() {
  const { theme } = useTheme();
  
  if (theme !== "theme-space") return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Star field */}
      {Array.from({ length: 60 }).map((_, i) => {
        const top = (i * 37 + 13) % 100;
        const left = (i * 83 + 17) % 100;
        const duration = 1.5 + (i % 5) * 0.7;
        const delay = (i % 8) * 0.4;
        return (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 rounded-full bg-white animate-twinkle"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              '--duration': `${duration}s`,
              animationDelay: `${delay}s`
            } as any}
          />
        );
      })}

      {/* Nebula blobs */}
      <div className="absolute w-96 h-96 rounded-full blur-3xl opacity-20 bg-purple-500 animate-nebula top-1/4 left-1/4" />
      <div className="absolute w-96 h-96 rounded-full blur-3xl opacity-20 bg-blue-500 animate-nebula top-1/2 right-1/4" style={{ animationDelay: '2s' }} />
      <div className="absolute w-96 h-96 rounded-full blur-3xl opacity-20 bg-pink-500 animate-nebula bottom-1/4 left-1/3" style={{ animationDelay: '4s' }} />

      {/* Shooting stars */}
      {[0, 3, 7].map((delay, i) => (
        <div
          key={`shooting-${i}`}
          className="absolute top-0 left-0 w-16 h-0.5 rounded-full bg-gradient-to-r from-white to-transparent animate-shooting-star"
          style={{
            animationDelay: `${delay}s`,
            animationIterationCount: 'infinite'
          }}
        />
      ))}
    </div>
  );
}