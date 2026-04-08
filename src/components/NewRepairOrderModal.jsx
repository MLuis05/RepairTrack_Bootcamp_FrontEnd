import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import PropTypes from 'prop-types';
import './NewRepairOrderModal.css';
import { fetchYears, fetchMakes, fetchModels, createVehicleWithOrder, createVehicle } from './data/data';

const NewRepairOrderModal = ({ onClose, onCreate, nextSequence }) => {
  const formatOrderId = (seq) => `ORDRPR-00${String(seq).padStart(4, '0')}`;

  const [formData, setFormData] = useState({
    id: '',
    creationDate: '',
    vin: '',
    brand: '',
    model: '',
    year: '',
    licensePlate: '',
    description: '',
    customerName: '',
    supervisorName: '',
    mechanicName: ''
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      id: formatOrderId(nextSequence),
      creationDate: new Date().toISOString().split('T')[0]
    }));
  }, [nextSequence]);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Special handling for customerName
    if (name === 'customerName') {
      // Only allow letters and spaces, limit to 30 characters
      const filteredValue = value
        .replace(/[^a-zA-Z\s]/g, '') // Remove any character that's not a letter or space
        .slice(0, 30); // Limit to 30 characters
      
      setFormData(prev => ({ ...prev, [name]: filteredValue }));
    } 
    // Special handling for licensePlate
    else if (name === 'licensePlate') {
      // Only allow letters and numbers, limit to 8 characters
      const filteredValue = value
        .replace(/[^a-zA-Z0-9]/g, '') // Remove any character that's not a letter or number
        .slice(0, 8) // Limit to 8 characters
        .toUpperCase(); // Convert to uppercase for consistency
      
      setFormData(prev => ({ ...prev, [name]: filteredValue }));
    } 
    else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const validate = () => {
  const required = ['vin','brand','model','year','customerName','licensePlate'];
    const newErrors = {};
    required.forEach(f => { if(!formData[f]?.trim()) newErrors[f] = 'Required'; });
    
    // VIN: alphanumeric characters and length 17
    if(formData.vin && (!/^[A-Za-z0-9]{17}$/.test(formData.vin))) {
      newErrors.vin = 'VIN must be exactly 17 alphanumeric characters';
    }
    
    // Year: must be 4 digits and between 1900 and current year
    const currentYear = new Date().getFullYear();
    if(formData.year && !/^\d{4}$/.test(formData.year)) {
      newErrors.year = '4-digit year';
    } else if(formData.year && (parseInt(formData.year, 10) < 1900 || parseInt(formData.year, 10) > currentYear)) {
      newErrors.year = `Year must be between 1900 and ${currentYear}`;
    }
    
    // Customer Name: only letters and spaces, max 30 characters
    if(formData.customerName && !/^[a-zA-Z\s]+$/.test(formData.customerName)) {
      newErrors.customerName = 'Customer name can only contain letters and spaces';
    } else if(formData.customerName && formData.customerName.length > 30) {
      newErrors.customerName = 'Customer name cannot exceed 30 characters';
    }
    
    // License Plate: only letters and numbers, max 8 characters
    if(formData.licensePlate && !/^[A-Za-z0-9]+$/.test(formData.licensePlate)) {
      newErrors.licensePlate = 'License plate can only contain letters and numbers';
    } else if(formData.licensePlate && formData.licensePlate.length > 8) {
      newErrors.licensePlate = 'License plate cannot exceed 8 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [apiError, setApiError] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if(!validate()) {
      Swal.fire({
        icon: 'error',
        title: 'Validation Error',
        text: 'Please fill all required fields correctly.'
      });
      return;
    }
    const confirmResult = await Swal.fire({
      title: 'Create Repair Order?',
      text: 'Are you sure you want to create this repair order?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, create it!',
      cancelButtonText: 'Cancel',
      backdrop: `<div style="z-index: 3001; background: rgba(0,0,0,0.4);"></div>`,
      customClass: {
        popup: 'swal2-zfix',
        container: 'swal2-zfix-container'
      },
      allowOutsideClick: false,
      allowEscapeKey: false
    });
    if (!confirmResult.isConfirmed) return;
    try {
      const payload = {
        vin: formData.vin,
        brand: formData.brand,
        model: formData.model,
        year: formData.year,
        licensePlate: formData.licensePlate,
        owner: formData.customerName,
        createdBy: 1
      };
      await createVehicle(payload);
      const newOrder = {
        id: formData.id,
        creationDate: formData.creationDate,
        vin: formData.vin,
        brand: formData.brand,
        model: formData.model,
        year: formData.year,
        licensePlate: formData.licensePlate
      };
      await Swal.fire({
        icon: 'success',
        title: 'Repair Order Created',
        text: 'The repair order was created successfully.',
        backdrop: `<div style="z-index: 3001; background: rgba(0,0,0,0.4);"></div>`,
        customClass: {
          popup: 'swal2-zfix',
          container: 'swal2-zfix-container'
        },
        allowOutsideClick: false,
        allowEscapeKey: false
      });
      onCreate(newOrder);
      setTimeout(() => {
        Swal.close();
        onClose();
        window.location.reload();
      }, 300);
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err?.response?.data?.message || err?.message || 'Failed to create vehicle.',
        backdrop: `<div style="z-index: 3001; background: rgba(0,0,0,0.4);"></div>`,
        customClass: {
          popup: 'swal2-zfix',
          container: 'swal2-zfix-container'
        }
      });
      setApiError(
        err?.response?.data?.message ||
        err?.message ||
        'Failed to create vehicle.'
      );
    }
  };

  const [yearOptions, setYearOptions] = useState([]);
  const [yearLoading, setYearLoading] = useState(true);
  const [yearError, setYearError] = useState(false);

  const [makeOptions, setMakeOptions] = useState([]);
  const [makeLoading, setMakeLoading] = useState(false);
  const [makeError, setMakeError] = useState(false);

  const [modelOptions, setModelOptions] = useState([]);
  const [modelLoading, setModelLoading] = useState(false);
  const [modelError, setModelError] = useState(false);

  useEffect(() => {
    setYearLoading(true);
    setYearError(false);
    fetchYears()
      .then(years => {
        setYearOptions(years);
        setYearLoading(false);
      })
      .catch(() => {
        setYearOptions([]);
        setYearLoading(false);
        setYearError(true);
      });
  }, []);

  // Fetch models when year and brand change
  useEffect(() => {
    if (!formData.year || !/^\d{4}$/.test(formData.year) || !formData.brand) {
      setModelOptions([]);
      return;
    }
    setModelLoading(true);
    setModelError(false);
    fetchModels(formData.year, formData.brand)
      .then(models => {
        setModelOptions(models);
        setModelLoading(false);
      })
      .catch(() => {
        setModelOptions([]);
        setModelLoading(false);
        setModelError(true);
      });
  }, [formData.year, formData.brand]);

  // Fetch makes when year changes
  useEffect(() => {
    if (!formData.year || !/^\d{4}$/.test(formData.year)) {
      setMakeOptions([]);
      return;
    }
    setMakeLoading(true);
    setMakeError(false);
    fetchMakes(formData.year)
      .then(makes => {
        setMakeOptions(makes);
        setMakeLoading(false);
      })
      .catch(() => {
        setMakeOptions([]);
        setMakeLoading(false);
        setMakeError(true);
      });
  }, [formData.year]);

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className='h2'>Create New Repair Order</h2>
          <span className="status-label status-recepcion">RECEIVED</span>
          <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
        </div>
        {apiError && (
          <div className="error-msg" style={{ color: '#e74c3c', marginBottom: '1rem', textAlign: 'center' }}>
            {apiError}
          </div>
        )}
        <form onSubmit={handleSubmit} className="new-ro-form">
          

          <div className="form-row three-col">
            <div className="form-group">
              <label htmlFor="year">Year *</label>
              {yearLoading && <div style={{color:'#7f8c8d', fontSize:'0.95em'}}>Loading years...</div>}
              {!yearLoading && yearError && <div style={{color:'#e74c3c', fontSize:'0.95em'}}>Could not load years</div>}
              {!yearLoading && !yearError && (
                <select
                  id="year"
                  name="year"
                  className="styled-select"
                  value={formData.year}
                  onChange={e => setFormData(prev => ({ ...prev, year: e.target.value }))}
                >
                  <option value="">Select year</option>
                  {yearOptions.length === 0 ? (
                    <option value="" disabled>No years found</option>
                  ) : yearOptions.map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              )}
              {errors.year && <span className="error-msg">{errors.year}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="brand">Brand *</label>
              {makeLoading && <div style={{color:'#7f8c8d', fontSize:'0.95em'}}>Loading brands...</div>}
              {!makeLoading && makeError && <div style={{color:'#e74c3c', fontSize:'0.95em'}}>Could not load brands</div>}
              {!makeLoading && !makeError && (
                <select
                  id="brand"
                  name="brand"
                  className="styled-select"
                  value={formData.brand}
                  onChange={e => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                  disabled={!formData.year || makeOptions.length === 0}
                >
                  <option value="">{!formData.year ? 'Select year first' : 'Select brand'}</option>
                  {makeOptions.length === 0 && formData.year ? (
                    <option value="" disabled>No brands found</option>
                  ) : makeOptions.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              )}
              {errors.brand && <span className="error-msg">{errors.brand}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="model">Model *</label>
              {modelLoading && <div style={{color:'#7f8c8d', fontSize:'0.95em'}}>Loading models...</div>}
              {!modelLoading && modelError && <div style={{color:'#e74c3c', fontSize:'0.95em'}}>Could not load models</div>}
              {!modelLoading && !modelError && (
                <select
                  id="model"
                  name="model"
                  className="styled-select"
                  value={formData.model}
                  onChange={e => setFormData(prev => ({ ...prev, model: e.target.value }))}
                  disabled={!formData.year || !formData.brand || modelOptions.length === 0}
                >
                  <option value="">{!formData.brand ? 'Select brand first' : 'Select model'}</option>
                  {modelOptions.length === 0 && formData.brand ? (
                    <option value="" disabled>No models found</option>
                  ) : modelOptions.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              )}
              {errors.model && <span className="error-msg">{errors.model}</span>}
            </div>
          </div>

          <div className="form-row three-col">
            <div className="form-group">
              <label htmlFor="vin">VIN *</label>
              <input 
                id="vin"
                name="vin"
                value={formData.vin}
                onChange={e => {
                  // Allow letters and numbers only, convert to uppercase
                  const val = e.target.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
                  setFormData(prev => ({ ...prev, vin: val }));
                }}
                placeholder="Enter VIN"
                maxLength={17}
                pattern="[A-Za-z0-9]{17}"
              />
              {errors.vin && <span className="error-msg">{errors.vin}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="customerName">Customer Name *</label>
              <input 
                id="customerName" 
                name="customerName" 
                value={formData.customerName} 
                onChange={handleChange} 
                placeholder="Customer Name (letters and spaces only)" 
                maxLength="30"
                pattern="[a-zA-Z\s]*"
                title="Only letters and spaces allowed, maximum 30 characters"
              />
              {errors.customerName && <span className="error-msg">{errors.customerName}</span>}
              <small className="character-count">{formData.customerName.length}/30 characters</small>
            </div>

            <div className="form-group">
              <label htmlFor="licensePlate">License Plate *</label>
              <input 
                id="licensePlate" 
                name="licensePlate" 
                value={formData.licensePlate} 
                onChange={handleChange} 
                placeholder="License Plate (letters and numbers only)" 
                maxLength="8"
                pattern="[A-Za-z0-9]*"
                title="Only letters and numbers allowed, maximum 8 characters"
                style={{ textTransform: 'uppercase' }}
              />
              {errors.licensePlate && <span className="error-msg">{errors.licensePlate}</span>}
              <small className="character-count">{formData.licensePlate.length}/8 characters</small>
            </div>
            
          </div>
          <div className="modal-actions">
            <button type="button" className="secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="primary">Create Repair Order</button>
          </div>
        </form>
      </div>
    </div>
  );
};

NewRepairOrderModal.propTypes = {
  onClose: PropTypes.func.isRequired,
  onCreate: PropTypes.func.isRequired,
  nextSequence: PropTypes.number.isRequired
};

export default NewRepairOrderModal;
