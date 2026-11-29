import React from "react";
import { ErrorRecovery } from "./ErrorRecovery";

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  attempts: number;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, attempts: 0 };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  handleReset = (): void => {
    this.setState((state) => ({
      hasError: false,
      error: null,
      attempts: state.attempts + 1,
    }));
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <ErrorRecovery
          error={this.state.error}
          attempts={this.state.attempts}
          onReset={this.handleReset}
        />
      );
    }

    return this.props.children;
  }
}
