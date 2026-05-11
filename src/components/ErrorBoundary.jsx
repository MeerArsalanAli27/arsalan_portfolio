import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center w-full h-screen bg-background text-white p-8">
          <div className="text-center">
            <h2 className="font-display text-2xl mb-4 italic uppercase">Visual System Offline</h2>
            <p className="font-sans text-sm text-white/50 mb-8">The 3D rendering engine encountered a critical error. The interface is still functional.</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-accent font-display text-xs uppercase italic tracking-widest"
            >
              Attempt Reboot
            </button>
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
