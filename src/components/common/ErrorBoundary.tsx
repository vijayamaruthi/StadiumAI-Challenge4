import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  fallbackMessage?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: null
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Dashboard rendering error:', error, info.componentStack);
  }

  handleRecover = () => {
    this.setState({
      hasError: false,
      errorMessage: null
    });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="min-h-screen bg-[#F7FBF9] px-4 py-12 text-ink">
        <section
          aria-labelledby="error-boundary-title"
          className="mx-auto max-w-xl rounded-lg border border-rose-700 bg-white p-6 shadow-panel"
          role="alert"
        >
          <h1 id="error-boundary-title" className="text-2xl font-black">
            {this.props.fallbackTitle ?? 'StadiumAI needs a quick reset'}
          </h1>
          <p className="mt-3 text-sm leading-6 text-zinc-700">
            {this.props.fallbackMessage ??
              'The dashboard caught a local rendering error. You can recover safely without leaving demo mode.'}
          </p>
          {this.state.errorMessage && (
            <p className="mt-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm font-bold text-zinc-800">
              {this.state.errorMessage}
            </p>
          )}
          <button
            type="button"
            className="mt-4 rounded-lg bg-emerald-700 px-4 py-3 text-sm font-black text-white hover:bg-emerald-800"
            onClick={this.handleRecover}
          >
            Recover dashboard
          </button>
        </section>
      </main>
    );
  }
}
