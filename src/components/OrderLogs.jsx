import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { fetchOrderLogs } from './data/data';
import './OrderLogs.css';

const OrderLogs = ({ orderId }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!orderId) return;
    setLoading(true);
    fetchOrderLogs(orderId)
      .then(data => {
        setLogs(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => {
        setLogs([]);
        setError('Could not load logs');
        setLoading(false);
      });
  }, [orderId]);

  if (loading) return <div className="order-logs-section">Loading logs...</div>;
  if (error) return <div className="order-logs-section error">{error}</div>;
  if (!logs.length) return <div className="order-logs-section">No logs found for this order.</div>;

  return (
    <div className="order-logs-section">
      <h3 className="logs-title">Order Step Logs</h3>
      <div className="order-logs-container">
        <ul className="logs-list">
          {logs.map((log, idx) => (
            <li key={log.id || idx} className="log-item">
              <div className="log-step"><strong>Step:</strong> {log.stepId}</div>
              <div className="log-date"><strong>Date:</strong> {((log.date || log.createdAt) ? (new Date(log.date || log.createdAt).toISOString().slice(0,10)) : '-') }</div>
              <div className="log-user"><strong>Status:</strong> {log.accepted ? 'Accepted' : 'Rejected'}</div>
              <div className="log-desc">{log.description || log.details || '-'}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

OrderLogs.propTypes = {
  orderId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired
};

export default OrderLogs;
