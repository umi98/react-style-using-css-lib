import React, { Component } from "react";

class SimpleFormAndList extends Component {
  constructor(props) {
    super(props);
    // this.dataList = [
    //   { id: 1, name: 'Item 1', description: 'Description 1' },
    //   { id: 2, name: 'Item 2', description: 'Description 2' },
    //   { id: 3, name: 'Item 3', description: 'Description 3' },
    // ];
    // this.nameInput = React.createRef();
    // this.descriptionInput = React.createRef();
    this.state = {
      dataList : [],
      name: '',
      description: ''
    }
  }

  handleChange = event => {
    const {name, value} = event.target;
    this.setState({[name] : value});
  }

  addItem = (event) => {
    event.preventDefault();
    const newItem = {
      id: this.state.dataList.length + 1,
      name: this.state.name,
      description: this.state.description
    };
    this.setState(prevState => ({
      dataList : [...prevState.dataList, newItem],
      name: '',
      description : '',
    }));
    console.log('Item ditambahkan ', newItem);
    console.log('Data sekarang ', this.dataList);
  }

  render() {
    return (
      <div className="bg-white text-black p-8 rounded-md max-w-md mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Simple Form and List</h1>
        <form onSubmit={this.addItem}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Name: </label>
            <input
              type="text"
              value={this.state.name}
              onChange={this.handleChange}
              name="name"
              className="w-full border border-gray-300 p-2 rounded-md"
              placeholder="masukkan nama"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Description: </label>
            <input
              type="text"
              value={this.state.description}
              onChange={this.handleChange}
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
          <ul>
            {this.state.dataList.map(item => (
              <li key={item.id}>
                {item.name} : {item.description}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
}

export default SimpleFormAndList;