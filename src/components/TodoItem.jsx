import { Draggable } from "@hello-pangea/dnd";

function TodoItem({ task, index, deleteTask }) {
  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          style={{
            padding: "10px",
            margin: "8px",
            background: "#eee",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "space-between",
            ...provided.draggableProps.style
          }}
        >
          {task.text}

          <button onClick={() => deleteTask(task.id)}>
            ❌
          </button>
        </div>
      )}
    </Draggable>
  );
}

export default TodoItem;