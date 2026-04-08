import React, { useState, useEffect } from 'react';
import { fetchOrderById } from './data/data';
import './FilterPanel.css';
import './RepairOrderGrid.css';

const RepairOrderGrid = ({ data: propData, onOrderClick, onFilter, onReset, onFilterResultsUpdate }) => {
  const [filters, setFilters] = useState({
    orderId: '',
    creationDate: '',
    creator: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [filtered, setFiltered] = useState(propData || []);
  const pageSize = 8;

  useEffect(() => {
      // Si no hay filtro activo, muestra todos los datos
      if (!filters.orderId && !filters.creationDate && !filters.creator) {
        const data = propData || [];
        setFiltered(data);
        // Notificar al componente padre cuando se resetean los datos
        if (onFilterResultsUpdate) {
          onFilterResultsUpdate(data.length);
        }
      }
      setCurrentPage(1);
    }, [propData, filters, onFilterResultsUpdate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = async () => {
    let results = [];
    if (filters.orderId) {
      try {
        const result = await fetchOrderById(filters.orderId);
        if (result) {
          results = Array.isArray(result) ? result : [result];
        }
      } catch (err) {
        console.error('Error fetching order by ID:', err);
        results = [];
      }
    } else {
      results = propData || [];
    }
    
    setFiltered(results);
    setCurrentPage(1);
    
    // Notificar al componente padre sobre el número de resultados
    if (onFilterResultsUpdate) {
      onFilterResultsUpdate(results.length);
    }
    
    onFilter && onFilter(filters);
  };

  const handleReset = () => {
    setFilters({ orderId: '', creationDate: '', creator: '' });
    const resetData = propData || [];
    setFiltered(resetData);
    setCurrentPage(1);
    
    // Notificar al componente padre sobre el número de resultados
    if (onFilterResultsUpdate) {
      onFilterResultsUpdate(resetData.length);
    }
    
    onReset && onReset();
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleOrderClick = (orderId) => {
    if (onOrderClick) {
      onOrderClick(orderId);
    } else {
      console.log(`Clicked on order: ${orderId}`);
    }
  };

  if (!filtered || filtered.length === 0) {
    return (
      <div className="grid-container">
        <div className="filter-controls">
          <h3 style={{ color: '#2c3e50' }}>Filter Repair Orders</h3>
          <div className="filter-group">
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
        <div className="no-data">
          <p>No repair orders found.</p>
        </div>
      </div>
    );
  }

  // Ordenar de más reciente a más antigua por id
  const sorted = [...filtered].sort((a, b) => {
    // Usar idOrder si existe, si no usar id
    const aId = a.idOrder !== undefined ? a.idOrder : a.id;
    const bId = b.idOrder !== undefined ? b.idOrder : b.id;
    // Si es numérico
    if (!isNaN(Number(bId)) && !isNaN(Number(aId))) {
      return Number(bId) - Number(aId);
    }
    // Si es string
    return String(bId).localeCompare(String(aId));
  });
  // Pagination logic
  const totalPages = Math.ceil(sorted.length / pageSize);
  const startIdx = (currentPage - 1) * pageSize;
  const endIdx = startIdx + pageSize;
  const paginatedData = sorted.slice(startIdx, endIdx);

  return (
    <div className="grid-container">
      
        <div className="filter-controls">
          <h3 style={{ color: '#2c3e50' }}>Filter Repair Orders</h3>
          <div className="filter-group">
            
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
      
      <table className="repair-order-grid">
        <thead>
          <tr>
            <th width="190px">Order Code</th>
            <th>Brand</th>
            <th width="150px">Model</th>
            <th>Year</th>
            <th>VIN</th>
            <th>License Plate</th>
            <th>Owner</th>
            <th>Completed Step</th>
            <th width="300px">Last Accepted Details</th>
            <th>Created At</th>
            <th>Creator ID</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((order, idx) => (
            <tr key={order.idOrder || order.orderCode || idx}>
              <td>
                <button
                  type="button"
                  className="order-link"

                  style={{ cursor: 'pointer', color: '#2980b9', textDecoration: 'underline', background: 'none', border: 'none', padding: 0 }}
                  onClick={() => handleOrderClick(order.orderCode)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleOrderClick(order.orderCode);
                    }
                  }}
                  tabIndex={0}
                  aria-label={`View details for order ${order.orderCode}`}
                >
                  {order.orderCode}
                </button>
              </td>
              <td>{order.brand}</td>
              <td>{order.model}</td>
              <td>{order.vehicleYear}</td>
              <td>{order.vin}</td>
              <td>{order.licensePlate}</td>
              <td>{order.owner}</td>
              <td>
                <span className={`status-badge status-${order.stepName.toLowerCase().replace(' ', '-')}`}>
                  {order.stepName}
                </span>
              </td>
              <td>{order.lastAcceptedDetails}</td>
              <td>{order.createdAt ? formatDate(order.createdAt) : ''}</td>
              <td>{order.creator}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Pagination Controls */}
      <div className="pagination-controls">
        <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>&laquo; Prev</button>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={currentPage === i + 1 ? 'active' : ''}
            onClick={() => handlePageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>Next &raquo;</button>
      </div>
    </div>
  );
};

export default RepairOrderGrid;
