import React from 'react';
import '../components/NewRepairOrderModal.css';

const ORDER_STATES = [
  'RECEIVED',
  'DIAGNOSTIC',
  'QUOTATION',
  'REPAIR',
  'TEST',
  'DELIVERY'
];

function getCurrentStep(status) {
  const normalized = status?.toUpperCase();
  if (normalized?.includes('RECEIVED')) return 0;
  if (normalized?.includes('DIAGNOSTIC')) return 1;
  if (normalized?.includes('QUOTATION')) return 2;
  if (normalized?.includes('REPAIR')) return 3;
  if (normalized?.includes('TEST')) return 4;
  if (normalized?.includes('DELIVERY')) return 5;
  return 0;
}

const OrderStatusBar = ({ status }) => {
  const currentStep = getCurrentStep(status);
  return (
    <div className="order-progress-bar">
      {ORDER_STATES.map((step, idx) => (
        <div
          key={step}
          className={`progress-step${idx === currentStep ? ' current' : ''}${idx < currentStep ? ' completed' : ''}`}
        >
          <div className="progress-circle">{idx + 1}</div>
          <div className="progress-label">{step}</div>
          {idx < ORDER_STATES.length - 1 && <div className="progress-line" />}
        </div>
      ))}
    </div>
  );
};

export default OrderStatusBar;
