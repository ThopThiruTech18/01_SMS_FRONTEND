import { Spinner } from 'react-bootstrap';

export default function Loading({ text = 'Loading...' }) {
  return (
    <div className="loading-state">
      <Spinner animation="border" role="status" />
      <span>{text}</span>
    </div>
  );
}
