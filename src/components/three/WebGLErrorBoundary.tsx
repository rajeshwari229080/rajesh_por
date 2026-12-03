import { Component, type ReactNode, useEffect, useState } from 'react';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function useWebGLSupport(): boolean {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}

export function StaticSchematicFallback({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-[#e5e0d6] bg-[#f2efe9] p-6 text-center">
      <svg
        viewBox="0 0 240 140"
        className="mb-4 h-28 w-48 text-[#0d9488]"
        fill="none"
        aria-hidden="true"
      >
        <rect x="75" y="35" width="90" height="70" rx="6" stroke="currentColor" strokeWidth="1.5" />
        <rect x="93" y="50" width="54" height="40" rx="3" stroke="#c25922" strokeWidth="1.2" />
        <path d="M25 50H75M25 70H75M25 90H75M165 50H215M165 70H215M165 90H215" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2" />
        <circle cx="25" cy="50" r="3" fill="#0d9488" />
        <circle cx="215" cy="70" r="3" fill="#c25922" />
        <circle cx="25" cy="90" r="3" fill="#17191c" />
      </svg>
      <p className="font-mono-tech text-xs uppercase tracking-widest text-[#17191c]">{title}</p>
      <p className="mt-1 max-w-xs text-xs text-[#4b5058]">{subtitle}</p>
    </div>
  );
}
