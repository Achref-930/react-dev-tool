export default function Child({ message = 'No message provided' }) {
  return (
    <div className="row spaced">
      <span>Child says:</span>
      <strong>{message}</strong>
    </div>
  );
}
