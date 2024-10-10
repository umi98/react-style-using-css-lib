import { FaEdit, FaTrash } from "react-icons/fa";

const TableComponent = ({dataList, editItem, deleteItem}) => {
  return (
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
    </div>
  )
}

export default TableComponent;