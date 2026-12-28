import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { setTone } from '../lib/stage.ts';

export function NotFound() {
  useEffect(() => setTone('multiverse'), []);
  return (
    <div className="page lost">
      <h1>This branch was pruned</h1>
      <p>There is no page at this address.</p>
      <Link to="/" className="btn btn-solid">
        Return to the Sacred Timeline
      </Link>
    </div>
  );
}
