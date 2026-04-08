import React, { useState } from 'react';
import './FilterPanel.css';

const FilterPanel = ({ onFilter, onReset }) => {
  const [filters, setFilters] = useState({
    orderId: '',
    creationDate: '',
    creator: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = () => {
    onFilter(filters);
  };

  const handleReset = () => {
    const resetFilters = {
      orderId: '',
      creationDate: '',
      creator: ''
    };
    setFilters(resetFilters);
    onReset();
  };

  return (
    <div className="filter-panel">
      
      <div className="filter-controls">
        <h3>Filter Repair Orders</h3>
        <div className="filter-group">
          <label htmlFor="orderId">Order Code:</label>
          <input
            type="text"
            id="orderId"
            name="orderId"
            value={filters.orderId}
            onChange={handleInputChange}
            placeholder="Enter Order Code"
          />
        </div>
       
        
        <div className="filter-buttons">
          <button 
            onClick={handleSearch} 
            className="search-btn"
          >
            Search
          </button>
          <button 
            onClick={handleReset} 
            className="reset-btn"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
