import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Editor crashed:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" style={{ padding: "16px", border: "1px solid red" }}>
          Something went wrong inside the editor. Please refresh the page.
        </div>
      );
    }

    return this.props.children;
  }
}