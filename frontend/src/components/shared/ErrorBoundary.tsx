import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('PsychCDS ErrorBoundary caught:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="min-h-64 flex items-center justify-center p-8">
          <div className="card rounded-2xl p-8 max-w-lg w-full text-center">
            <div className="text-4xl mb-4">⚠️</div>
            <h2 className="text-lg font-semibold text-[#e2e8f0] mb-2">
              Something went wrong
            </h2>
            <p className="text-sm text-[#64748b] mb-4">
              An unexpected error occurred in this section.
            </p>
            {this.state.error && (
              <details className="text-left mb-4">
                <summary className="text-xs text-[#64748b] cursor-pointer hover:text-[#94a3b8] mb-2">
                  Error details
                </summary>
                <div className="bg-[#0a0e1a] rounded-lg p-3 text-xs font-mono text-red-400 overflow-auto max-h-40">
                  {this.state.error.toString()}
                </div>
              </details>
            )}
            <button
              onClick={this.handleReset}
              className="btn-primary mx-auto"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
