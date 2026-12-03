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
    <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-cyan-500/20 bg-[#09111f] p-6 text-center">
      <svg
        viewBox="0 0 240 140"
        className="mb-4 h-28 w-48 text-cyan-400"
        fill="none"
        aria-hidden="true"
      >
        <rect x="75" y="35" width="90" height="70" rx="6" stroke="currentColor" strokeWidth="1.5" />
        <rect x="93" y="50" width="54" height="40" rx="3" stroke="#10b981" strokeWidth="1.2" />
        <path d="M25 50H75M25 70H75M25 90H75M165 50H215M165 70H215M165 90H215" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2" />
        <circle cx="25" cy="50" r="3" fill="#22d3ee" />
        <circle cx="215" cy="70" r="3" fill="#10b981" />
        <circle cx="25" cy="90" r="3" fill="#f59e0b" />
      </svg>
      <p className="font-mono-tech text-xs uppercase tracking-widest text-cyan-300">{title}</p>
      <p className="mt-1 max-w-xs text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}
