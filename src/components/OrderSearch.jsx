import React, { useState } from 'react';
import './OrderSearch.css';

const OrderSearch = ({ onSearch, isSearched }) => {
  const [orderId, setOrderId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (orderId.trim()) {
      onSearch(orderId.trim());
    }
  };

  const handleReset = () => {
    setOrderId('');
    onSearch('');
  };

  return (
    <div className={`search-container ${isSearched ? 'searched' : 'centered'}`}>
      <div className="search-content">
        <h1 className={`search-title ${isSearched ? 'small' : ''}`}>
          Find Your Repair Order
        </h1>
        <form onSubmit={handleSubmit} className="search-form">
          <div className="search-input-group">
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Enter Repair Order Code (e.g., ORD-PS85DX-HVSQ)"
              className="search-input"
              required
            />
            <button type="submit" className="search-btn">
              Search
            </button>
          </div>
        </form>
        {isSearched && (
          <button onClick={handleReset} className="reset-search-btn">
            New Search
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderSearch;
