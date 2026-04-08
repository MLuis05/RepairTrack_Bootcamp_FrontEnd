import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Swal from 'sweetalert2';

import { createOrderLog } from './data/data';
import './OrderLogForm.css';

const STEPS = [
  'Receive',
  'Diagnostic',
  'Quotation',
  'Repair',
  'Test',
  'Delivery'
];

const ORDER_STATES = [
  'RECEIVED',
  'DIAGNOSTIC',
  'QUOTATION',
  'REPAIR',
  'TEST',
  'DELIVERY'
];

const OrderLogForm = ({ currentStep, orderId, creatorId, onLogCreated, onStepChange }) => {
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);

  // Encuentra el siguiente paso usando ORDER_STATES
  const currentIdx = ORDER_STATES.indexOf(currentStep);
  const nextStep = currentIdx >= 0 && currentIdx < ORDER_STATES.length - 1 ? ORDER_STATES[currentIdx + 1] : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!details.trim()) {
      Swal.fire({ icon: 'error', title: 'Missing fields', text: 'Please enter details.' });
      return;
    }
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to create a new log and advance to the next step?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, create log',
      cancelButtonText: 'Cancel'
    });
    if (!result.isConfirmed) return;
    setLoading(true);
    try {
      const payload = {
        idOrder: orderId,
        stepId: nextStep,
        accepted: true,
        details,
        performedBy: creatorId
      };
      console.log('Log POST payload:', payload);
      console.log('Current step:', currentStep);
      console.log('Next step:', nextStep);
      console.log('ORDER_STATES array:', ORDER_STATES);
      await createOrderLog(payload);
      Swal.fire({ icon: 'success', title: 'Log created', text: `Step advanced to: ${nextStep}` })
        .then(() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
          window.location.reload();
        });
      setDetails('');
      if (onLogCreated) onLogCreated();
      if (onStepChange && nextStep) onStepChange(nextStep);
    } catch (err) {
      console.error('Error creating log:', err);
      console.error('Error response:', err.response?.data);
      console.error('Error status:', err.response?.status);
      Swal.fire({ 
        icon: 'error', 
        title: 'Error', 
        text: `Could not create log. ${err.response?.data?.message || err.message || 'Unknown error'}` 
      });
    }
    setLoading(false);
  };

  // Si ya está en el último paso, solo muestra mensaje
  if (!nextStep) {
    return (
      <div className="order-log-form-section">
        <h3 className="log-form-title">Order Completed</h3>
        <div className="readonly-field">No further steps. This order is completed.</div>
      </div>
    );
  }

  return (
    <div className="order-log-form-section">
      <h3 className="log-form-title">Add Log for Next Step</h3>
      <form className="order-log-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Last Completed Step</label>
            <div className="readonly-field">{currentStep}</div>
          </div>
          <div className="form-group">
            <label>Current Step</label>
            <div className="readonly-field">{nextStep}</div>
          </div>
        </div>
        <div className="form-row">
          <div className="form-group" style={{ flex: 2 }}>
            <label>Details</label>
            <input value={details} onChange={e => setDetails(e.target.value)} placeholder="Details of the step" />
          </div>
        </div>
        <div className="form-row" style={{ justifyContent: 'flex-end' }}>
          <button type="submit" className="primary" disabled={loading}>Add Log & Advance</button>
        </div>
      </form>
    </div>
  );
};

OrderLogForm.propTypes = {
  currentStep: PropTypes.string.isRequired,
  orderId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onLogCreated: PropTypes.func,
  onStepChange: PropTypes.func
};

export default OrderLogForm;
