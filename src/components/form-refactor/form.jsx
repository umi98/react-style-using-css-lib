import React, { useState } from "react";
import FormComponent from "./form-component";
import TableComponent from "./table-component";

const SimpleForm = () => {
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
        <FormComponent
          addItem={addItem}
          isEditing={isEditing}
          name={name}
          description={description}
          setName={setName}
          setDescription={setDescription}
        />

        <TableComponent
          dataList={dataList}
          editItem={editItem}
          deleteItem={deleteItem}
        />
      </div>
  );
}

export default SimpleForm;