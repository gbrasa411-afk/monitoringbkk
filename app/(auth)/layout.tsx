export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-dvh flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[#0F172A]">
        {/* Mesh gradient blobs */}
        <div
          className="absolute -top-40 -left-40 w-80 h-80 rounded-full animate-mesh"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-1/3 -right-20 w-96 h-96 rounded-full animate-mesh"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
            animationDelay: '-5s',
          }}
        />
        <div
          className="absolute -bottom-20 left-1/3 w-72 h-72 rounded-full animate-mesh"
          style={{
            background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)',
            animationDelay: '-10s',
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
}
