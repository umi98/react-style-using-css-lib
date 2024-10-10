import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const ToDoList = ({initialTodos}) => {
  const [todoList, setTodoList] = useState(initialTodos || []);
  const [todo, setTodo] = useState('');
  // const [description, setDescription] = useState('');
  const [isEditing, setEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [lastId, setLastId] = useState(
    todoList.length ? todoList[todoList.length - 1].id : 0
  );

  const addItem = (event) => {
    event.preventDefault();
    if (isEditing) {
      setTodoList(
        todoList.map((item) => item.id === editId ? {...item, todo} : item)
      );
      setEditing(false);
      setEditId(null);
    } else {
      const newItem = {
        id: lastId + 1,
        todo
      };
      setTodoList([...todoList, newItem]);
      setLastId(prevId => prevId + 1);
    }
    setTodo('');
  }

  const editItem = (id) => {
    const itemToEdit = todoList.find((item) => item.id === id);
    setTodo(itemToEdit.todo);
    setEditing(true);
    setEditId(id);
  }

  const deleteItem = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
  }

  return (
      <div className="bg-white text-black p-8 rounded-md mx-auto">
        <h1 className="text-2xl font-semibold mb-4">To Do List</h1>
        <form onSubmit={addItem}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Task: </label>
            <input
              type="text"
              value={todo}
              onChange={(e) => setTodo(e.target.value)}
              name="todo"
              className="w-full border border-gray-300 p-2 rounded-md"
              placeholder="masukkan tugas"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-3 rounded-md hover:bg-blue-800 transition-colors"
          >
            Tambah tugas
          </button>
        </form>

        <div className="py-8">
          <h2 className="text-xl text-semibold mb-4">To Do List</h2>
          <table className="min-w-full table-auto border-collapse border border-gray-300">
            <thead>
              <tr className="br-gray-200">
                <th className="px-4 py-2 border border-gray-300 text-center">ID</th>
                <th className="px-4 py-2 border border-gray-300 text-center">Task</th>
                <th className="px-4 py-2 border border-gray-300 text-center border-b-0"></th>
              </tr>
            </thead>
            <tbody>
              {todoList.map(item => (
                <tr>
                  <td key={item.id} className="px-4 py-2 border border-gray-300 text-center">{item.id}</td>
                  <td className="px-4 py-2 border border-gray-300">{item.todo}</td>
                  <td className="px-4 py-2 border border-gray-300 border-b-0 border-l-0 border-r-0 flex justify-center space-x-4">
                    <button onClick={() => editItem(item.id)}><FaEdit className="text-orange-500"/></button>
                    <button onClick={() => deleteItem(item.id)}><FaTrash className="text-red-500"/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul>
          </ul>
        </div>
      </div>
  );
}

export default ToDoList;