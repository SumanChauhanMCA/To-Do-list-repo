import logo from './logo.svg';
import './App.css';
import AddItem from "./Components/AddItem"

function App() {
  return (
    <div className="App">
      <header>
        <h1 className='title'> Assignment 2 - To Do list</h1>
      </header>
      <div className='container'>
        <AddItem />
      </div>
    </div>
  );
}

export default App;
