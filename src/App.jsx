// import './App.css'

import ProfileAge from "./components/profile-age/profile-age"
import ToDoList from "./components/todo/todo"


function App() {
  return (
    <>
      {/* <Header />
      <div className="layout">
        <div className="container">
          <CardBox />
        </div>
        <Footer />
      </div> */}
      {/* <SimpleForm /> */}
      <ProfileAge
      />

      <ToDoList 
        initialTodos={[
          {id:1, todo: 'Masak tumpeng'},
          {id:2, todo: 'Buat es kopyor'},
          {id:3, todo: 'Goreng pisang'},
        ]}
      />
    </>
  )
}

export default App
