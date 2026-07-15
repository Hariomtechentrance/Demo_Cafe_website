import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

interface State {
  failed: boolean;
}

/** Catches WebGL/context-creation failures so a blocked GPU degrades to a plain gradient instead of a crash. */
export class CanvasErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div
          className={`bg-gradient-to-b from-panel-light/60 to-ink ${this.props.className ?? ""}`}
        />
      );
    }
    return this.props.children;
  }
}
