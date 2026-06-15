import React from "react";
import { Alert } from "reactstrap";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
};

export class PageErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("PageErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Alert color="danger" className="m-3">
          Something went wrong while loading this page. Please refresh and try
          again.
        </Alert>
      );
    }

    return this.props.children;
  }
}
