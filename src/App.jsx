import React from "react";
import { useRecoilState } from "recoil";
import { todoItemAtom } from "./atoms/atoms";

const App = () => {
  const ids = [1, 2, 3, 4, 5];
  console.log("app render");
  return (
    <div>
      {ids.map((id) => (
        <TodoItem key={id} id={id} />
      ))}
    </div>
  );
};
const TodoItem = ({ id }) => {
  const [todo, setTodo] = useRecoilState(todoItemAtom(id));
  console.log(`todo item render ${id}`);
  return (
    <div>
      <b>id : {todo.id}</b>
      <h2>title : {todo.title}</h2>

      <h3>
        <input
          type="text"
          onInput={(e) =>
            setTodo((prev) => ({ ...prev, description: e.target.value }))
          }
          placeholder="Enter Description"
          value={todo.description}
        />
      </h3>
      <h4>{todo.description && `Todo Description : ${todo.description}`} </h4>
      <h5>completed : {todo.completed.toString()}</h5>
    </div>
  );
};

export default App;
