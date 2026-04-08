import React from 'react';
import './OrderDetail.css';

const OrderDetail = ({ orderId, orderData, onNewSearch, isLoading }) => {
  if (!orderId) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="order-detail-container">
        <div className="order-loading">
          <div className="loading-spinner">🔄</div>
          <h2>Searching...</h2>
          <p>Looking for repair order: <strong>{orderId}</strong></p>
        </div>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="order-detail-container">
        <div className="order-not-found">
          <div className="not-found-icon">❌</div>
          <h2>Order Not Found</h2>
          <p>No repair order found with ID: <strong>{orderId}</strong></p>
          <p>Please check the order Code and try again.</p>
          <div className="order-actions">
            <button
              onClick={onNewSearch}
              className="action-btn new-search"
            >
              New Search
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-detail-container">
      <div className="order-detail-content">
        <div className="order-header">
          <h2>Repair Order Details</h2>
          <span className={`status-badge status-${orderData.stepName.toLowerCase().replace(' ', '-')}`}>
            {orderData.stepName}
          </span>
        </div>

        <div className="order-info-grid">
          <div className="info-item">
            <label>Order Code:</label>
            <div className="value">{orderData.orderCode}</div>
          </div>
          <div className="info-item">
            <label>Vehicle:</label>
            <div className="value">{orderData.brand} {orderData.model}</div>
          </div>
          <div className="info-item">
            <label>Creator:</label>
            <div className="value">{orderData.creator}</div>
          </div>
          <div className="info-item">
            <label>Creation Date:</label>
            <div className="value">{new Date(orderData.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</div>
          </div>
          <div className="info-item full-width">
            <label>Description:</label>
            <div className="value">{orderData.lastAcceptedDetails}</div>
          </div>
        </div>

        <div className="order-actions">
          <button
            onClick={onNewSearch}
            className="action-btn new-search"
          >
            New Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
