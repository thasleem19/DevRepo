import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Register from './Register';
import Employeecrud from './Employeecrud';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/employee" element={<Employeecrud />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;