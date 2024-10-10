import React, { useState } from "react";


const SimpleFormAndListFunc = () => {
  const [dataList, setDataList] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isEditing, setEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  
  // const handleChange = (event) => {
  //   const {name, value} = event.target;
  //   if (name === "name") setName(value);
  //   if (name === "description") setDescription(value);
  // };

  const addItem = (event) => {
    event.preventDefault();
    if (isEditing) {
      setDataList(
        dataList.map((item) => item.id === editId ? {...item, name, description} : item)
      );
      setEditing(false);
      setEditId(null);
    } else {
      let numId = 1;
      if (dataList.length !== 0){
        numId = dataList.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1;
      }
      const newItem = {
        id: numId,
        name: name,
        description: description
      };
      setDataList([...dataList, newItem]);
    }
    setName('');
    setDescription('');
  }

  const editItem = (id) => {
    const itemToEdit = dataList.find((item) => item.id === id);
    setName(itemToEdit.name);
    setDescription(itemToEdit.description);
    setEditing(true);
    setEditId(id);
  }

  const deleteItem = (id) => {
    setDataList(dataList.filter((item) => item.id !== id));
  }

  return (
      <div className="bg-white text-black p-8 rounded-md mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Simple Form and List</h1>
        <form onSubmit={addItem}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Name: </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              name="name"
              className="w-full border border-gray-300 p-2 rounded-md"
              placeholder="masukkan nama"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Description: </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              name="description"
              className="w-full border border-gray-300 p-2 rounded-md"
              placeholder="masukkan deskripsi"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-3 rounded-md hover:bg-blue-800 transition-colors"
          >
            Tambah item
          </button>
        </form>

        <div className="py-8">
          <h2 className="text-xl text-semibold mb-4">List Data</h2>
          <table className="min-w-full table-auto border-collapse border border-gray-300">
            <thead>
              <tr className="br-gray-200">
                <th className="px-4 py-2 border border-gray-300 text-center">ID</th>
                <th className="px-4 py-2 border border-gray-300 text-center">Name</th>
                <th className="px-4 py-2 border border-gray-300 text-center">Description</th>
                <th className="px-4 py-2 border border-gray-300 text-center border-b-0"></th>
              </tr>
            </thead>
            <tbody>
              {dataList.map(item => (
                <tr>
                  <td key={item.id} className="px-4 py-2 border border-gray-300 text-center">{item.id}</td>
                  <td className="px-4 py-2 border border-gray-300">{item.name}</td>
                  <td className="px-4 py-2 border border-gray-300">{item.description}</td>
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

export default SimpleFormAndListFunc;