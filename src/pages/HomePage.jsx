import React, { useState, useEffect } from 'react';
import NewRepairOrderModal from '../components/NewRepairOrderModal';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FilterPanel from '../components/FilterPanel';
import RepairOrderGrid from '../components/RepairOrderGrid';
import { getUserSession, isAuthenticated } from '../services/authService';
import { fetchAllOrders } from '../components/data/data';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [originalData, setOriginalData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [displayCount, setDisplayCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);
  const [user, setUser] = useState(null);

  // Check authentication and get user data
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/Login');
      return;
    }

    const userData = getUserSession();
    setUser(userData);
  }, [navigate]);

  // Load data from API
  useEffect(() => {
    if (!user) return;
    setIsLoading(true);
    fetchAllOrders()
      .then(orders => {
        setOriginalData(orders);
        setFilteredData(orders);
        setDisplayCount(orders.length);
        setIsLoading(false);
      })
      .catch(() => {
        setOriginalData([]);
        setFilteredData([]);
        setDisplayCount(0);
        setIsLoading(false);
      });
  }, [user]);

  const handleCreateNewOrder = () => {
    setShowNewOrderModal(true);
  };

  const handleFilterResultsUpdate = (count) => {
    setDisplayCount(count);
  };

  const handleAddNewOrder = async () => {
    // Espera un pequeño tiempo para que la API persista la orden
    setShowNewOrderModal(false);
    setIsLoading(true);
    setTimeout(() => {
      fetchAllOrders()
        .then(orders => {
          setOriginalData(orders);
          setFilteredData(orders);
          setDisplayCount(orders.length);
          setIsLoading(false);
        })
        .catch(() => {
          setOriginalData([]);
          setFilteredData([]);
          setDisplayCount(0);
          setIsLoading(false);
        });
    }, 500);
  };

  const handleOrderClick = (orderId) => {
    navigate(`/order/${orderId}`);
  };

  if (isLoading) {
    return (
      <div className="homepage">
        <Navbar />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading repair orders...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="homepage">
      <Navbar user={user} />

      <div className="main-content">
        <div className="container">
          <div className="content-section">
            <div className="section-header" >
              <div className="section-info">
                <h2>Repair Orders</h2>
                <span className="order-count">
                  {displayCount} order{displayCount !== 1 ? 's' : ''} found
                </span>
              </div>
              <button onClick={handleCreateNewOrder} className="create-order-btn">+ Create New Repair Order</button>
            </div>
            <RepairOrderGrid
              data={filteredData}
              onOrderClick={handleOrderClick}
              onFilterResultsUpdate={handleFilterResultsUpdate}
            />
          </div>
        </div>
      </div>

      {showNewOrderModal && (
        <NewRepairOrderModal
          onClose={() => setShowNewOrderModal(false)}
          onCreate={handleAddNewOrder}
          nextSequence={originalData.length + 1}
        />
      )}
    </div>
    
  );
};

export default HomePage;
