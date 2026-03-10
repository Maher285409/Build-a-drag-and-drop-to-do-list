import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import TodoItem from "./TodoItem";

function TodoList({ tasks, setTasks, deleteTask }) {

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(tasks);
    const [reorderedItem] = items.splice(result.source.index, 1);

    items.splice(result.destination.index, 0, reorderedItem);

    setTasks(items);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="tasks">
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>

            {tasks.map((task, index) => (
              <TodoItem
                key={task.id}
                task={task}
                index={index}
                deleteTask={deleteTask}
              />
            ))}

            {provided.placeholder}

          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}

export default TodoList;