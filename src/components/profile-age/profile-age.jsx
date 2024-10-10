import React, { Component } from "react";

class ProfileAge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      profileList : [],
      name: 'Ayam',
      age: 20,
      editing: false,
      editId: null,
    }
  }

  handleChange = event => {
    const {name, value} = event.target;
    this.setState({[name] : value});
  }

  render() {
    return (
      <div className="bg-white text-black p-8 rounded-md mx-auto mb-10">
        <h1 className="text-2xl font-semibold mb-4">Profile</h1>
        <form onSubmit={this.addItem}>
          <div className="mb-4 flex items-center">
            <label className="block text-md font-medium mb-2 w-48">Name: </label>
            <span className="block text-md font-medium mb-2 pl-2">{this.state.name}</span>
          </div>
          <div className="mb-4 flex items-center">
            <label className="block text-md font-medium mb-2 w-48">Age: </label>
            <span className="block text-md font-medium mb-2 pl-2">{this.state.age}</span>
          </div>
          <div className="mb-4 flex items-center">
            <label className="text-md font-medium mb-2 w-48">Change age: </label>
            <input
              type="number"
              value={this.state.age}
              onChange={this.handleChange}
              name="age"
              className="flex-grow border border-gray-300 p-2 rounded-md"
              placeholder="masukkan umur"
            />
          </div>
        </form>
      </div>
    );
  }
}

export default ProfileAge;