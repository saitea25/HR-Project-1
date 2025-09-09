import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CandidateForm = ({ candidate, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone_number: '',
    current_status: '',
    resume_link: ''
  });

  const [loading, setLoading] = useState(false);

  // If editing, populate form with candidate data
  useEffect(() => {
    if (candidate) {
      setFormData({
        name: candidate.name || '',
        email: candidate.email || '',
        phone_number: candidate.phone_number || '',
        current_status: candidate.current_status || '',
        resume_link: candidate.resume_link || ''
      });
    }
  }, [candidate]);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (candidate) {
        // Update existing candidate
        await axios.put(`http://localhost:8000/api/candidates/${candidate.id}`, formData);
      } else {
        // Create new candidate
        await axios.post('http://localhost:8000/api/candidates', formData);
      }
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone_number: '',
        current_status: '',
        resume_link: ''
      });
      
      onSave(); // Notify parent component
    } catch (error) {
      console.error('Error saving candidate:', error);
      alert('Error saving candidate. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#f9f9f9', padding: '20px', marginBottom: '20px' }}>
      <h3>{candidate ? 'Edit Candidate' : 'Add New Candidate'}</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Phone Number</label>
          <input
            type="text"
            name="phone_number"
            value={formData.phone_number}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Current Status</label>
          <select
            name="current_status"
            value={formData.current_status}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd' }}
          >
            <option value="">Select Status</option>
            <option value="Applied">Applied</option>
            <option value="Interviewing">Interviewing</option>
            <option value="Hired">Hired</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Resume Link</label>
          <input
            type="url"
            name="resume_link"
            value={formData.resume_link}
            onChange={handleChange}
            placeholder="https://example.com/resume.pdf"
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd' }}
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={loading}
            style={{ 
              backgroundColor: '#28a745', 
              color: 'white', 
              border: 'none', 
              padding: '10px 20px', 
              marginRight: '10px', 
              cursor: 'pointer' 
            }}
          >
            {loading ? 'Saving...' : (candidate ? 'Update' : 'Add')} Candidate
          </button>
          
          {candidate && (
            <button
              type="button"
              onClick={onCancel}
              style={{ 
                backgroundColor: '#6c757d', 
                color: 'white', 
                border: 'none', 
                padding: '10px 20px', 
                cursor: 'pointer' 
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CandidateForm;