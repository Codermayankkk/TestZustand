import { BrowserRouter, Route, Routes } from 'react-router';
import './App.css';
import AddEmployee from './pages/AddEmployee';
import Dashboard from './pages/Dashboard';
import UpdateEmployee from './pages/UpdateEmployee';

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/update/:id" element={<UpdateEmployee/>} />
        <Route path="/add" element={<AddEmployee/>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;
