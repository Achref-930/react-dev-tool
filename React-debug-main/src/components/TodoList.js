export default function TodoList({ items = [] }) {
  if (!items.length) {
    return <div className="empty">No todos yet</div>;
  }
  return (
    <ul className="list" aria-label="Todo list">
      {items.map((item) => (
        <li className="list-item" key={item.id}>
          <span>{item.title}</span>
          <span className="pill">#{item.id}</span>
        </li>
      ))}
    </ul>
  );
}
