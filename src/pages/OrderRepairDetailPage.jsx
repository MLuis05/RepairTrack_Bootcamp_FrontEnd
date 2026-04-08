import React, { useState, useEffect } from 'react';
import OrderStatusBar from '../components/OrderStatusBar';
import Navbar from '../components/Navbar';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchOrderById } from '../components/data/data';

import OrderLogs from '../components/OrderLogs';
import OrderLogForm from '../components/OrderLogForm';
import '../components/OrderLogs.css';
import '../components/OrderLogForm.css';
import '../pages/OrderRepairDetailPage.css';



const OrderRepairDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);


  useEffect(() => {
    if (!id) return;
    setIsLoading(true);
    fetchOrderById(id)
      .then(data => {
        // API may return array or object
        setOrder(Array.isArray(data) ? data[0] : data);
        setIsLoading(false);
      })
      .catch(() => {
        setOrder(null);
        setIsLoading(false);
      });
  }, [id]);


  if (isLoading) {
    return (
      <div className="modal-content" style={{ margin: '2rem auto', maxWidth: 600 }}>
        <h2>Loading Order...</h2>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="modal-content" style={{ margin: '2rem auto', maxWidth: 600 }}>
        <h2>Order Not Found</h2>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
          <button className="primary" onClick={() => navigate(-1)}>Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-detail-page">
      <div className="navbar-sticky-wrapper">
        <Navbar user={user} />
      </div>
      <div className="order-statusbar-sticky-wrapper">
        <OrderStatusBar status={order.stepName || order.status} />
      </div>
      <div className="main-content-grid">
        <div className="main-col-detail">
          <div className="order-detail-content">
            <h2 className='h2'>Repair Order Details</h2>
            <span className="status-label status-recepcion">{order.stepName}</span>
            <div className="new-ro-form">
              {/* ...existing code for order fields... */}
              <div className="form-row two-col">
                <div className="form-group">
                  <label>Order Code</label>
                  <div className="readonly-field">{order.orderCode}</div>
                </div>
                <div className="form-group">
                  <label>Created At</label>
                  <div className="readonly-field">{order.createdAt}</div>
                </div>
              </div>
              <div className="form-row three-col">
                <div className="form-group">
                  <label>Brand</label>
                  <div className="readonly-field">{order.brand}</div>
                </div>
                <div className="form-group">
                  <label>Model</label>
                  <div className="readonly-field">{order.model}</div>
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <div className="readonly-field">{order.vehicleYear}</div>
                </div>
              </div>
              <div className="form-row three-col">
                <div className="form-group">
                  <label>VIN</label>
                  <div className="readonly-field">{order.vin}</div>
                </div>
                <div className="form-group">
                  <label>License Plate</label>
                  <div className="readonly-field">{order.licensePlate}</div>
                </div>
                <div className="form-group">
                  <label>Owner</label>
                  <div className="readonly-field">{order.owner}</div>
                </div>
              </div>
              <div className="form-row two-col">
                <div className="form-group">
                  <label>Step Name</label>
                  <div className="readonly-field">{order.stepName}</div>
                </div>
                <div className="form-group">
                  <label>Last Accepted Details</label>
                  <div className="readonly-field">{order.lastAcceptedDetails}</div>
                </div>
              </div>
              <div className="form-row two-col">
                <div className="form-group">
                  <label>Creator Name</label>
                  <div className="readonly-field">{order.creator}</div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-actions"  style={{ display: 'flex', justifyContent: 'center' }}>
            <button className="primary" onClick={() => navigate(-1)}>Back</button>
          </div>
        </div>
        <div className="main-col-logs">
          <OrderLogs orderId={order.idOrder || order.id} />
          <OrderLogForm 
            currentStep={order.stepName || 'Receive'} 
            orderId={order.idOrder || order.id} 
            creatorId={order.creatorId} 
            onLogCreated={null} 
            onStepChange={null} 
          />
        </div>
      </div>
    </div>
  );
};

export default OrderRepairDetailPage;
