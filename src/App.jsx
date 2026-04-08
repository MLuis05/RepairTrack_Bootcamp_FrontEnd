import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import EntryPage from './pages/EntryPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import OrderRepairDetailPage from './pages/OrderRepairDetailPage'
import CustomerPage from './pages/CustomerPage'
import './App.css'

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<EntryPage />} />
          <Route path="/Home" element={<HomePage />} />
          <Route path="/Login" element={<LoginPage />} />
          <Route path="/order/:id" element={<OrderRepairDetailPage />} />
          <Route path="/customer/:id" element={<CustomerPage />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
