

function TodoItem({ todo, onUpdate, onDelete }) {
  if (!todo) return null; // Защита от undefined

  return (
    <li className="todo-item">
      <span>{todo.title}</span>
      <div className="actions">
        <button
          onClick={() => {
            const newTitle = prompt("Редактировать дело:", todo.title);
            if (newTitle !== null && newTitle.trim()) {
              onUpdate(todo.id, newTitle);
            }
          }}
          className="btn-edit"
        >
          ✏️
        </button>
        <button onClick={() => onDelete(todo.id)} className="btn-delete">
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
