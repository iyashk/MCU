import { Component, StrictMode, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'lenis/dist/lenis.css';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';
import { App } from './App.tsx';

/** A render error should leave a way out, not a blank page. Saved progress is not touched. */
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="page lost">
        <h1>Something broke the timeline</h1>
        <p>Your progress is safe in this browser. Reloading usually fixes it.</p>
        <button type="button" className="btn btn-solid" onClick={() => window.location.assign('/')}>
          Reload
        </button>
      </div>
    );
  }
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Boundary>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Boundary>
    </StrictMode>,
  );
}
