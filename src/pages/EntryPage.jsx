import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import OrderSearch from '../components/OrderSearch';
import OrderDetail from '../components/OrderDetail';
import { orderService } from '../services/orderService';
import './EntryPage.css';

const EntryPage = () => {
  const navigate = useNavigate();
  const [searchedOrderId, setSearchedOrderId] = useState('');
  const [orderData, setOrderData] = useState(null);
  const [isSearched, setIsSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (orderId) => {
    if (!orderId) {
      // Reset search
      setSearchedOrderId('');
      setOrderData(null);
      setIsSearched(false);
      return;
    }

    // Navigate to CustomerPage for public order viewing
    navigate(`/customer/${orderId}`);
  };

  return (
    <div className="entry-page">
      <PublicNavbar />
      
      <div className="entry-content">
        <div className="container">
          {!isSearched && (
            <OrderSearch 
              onSearch={handleSearch}
              isSearched={isSearched}
            />
          )}
          
          {isSearched && (
            <OrderDetail 
              orderId={searchedOrderId}
              orderData={orderData}
              onNewSearch={() => handleSearch('')}
              isLoading={isLoading}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default EntryPage;
