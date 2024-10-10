const FormComponent = ({addItem, isEditing, name, description, setName, setDescription}) => {
  const handleSubmit = (event) => {
    event.preventDefault();
    addItem();
  }

  return (
    <>
      <h1 className="text-2xl font-semibold mb-4">Simple Form and List</h1>
        <form onSubmit={handleSubmit}>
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
            {isEditing ? 'Simpan Perubahan' : 'Tambah item'}
          </button>
        </form>
    </>
  )
}

export default FormComponent;