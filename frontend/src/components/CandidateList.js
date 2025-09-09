import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CandidateList = ({ onEdit, onRefresh, refresh }) => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch candidates from API
  const fetchCandidates = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/candidates');
      setCandidates(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching candidates:', error);
      setLoading(false);
    }
  };

  // Delete candidate
  const deleteCandidate = async (id) => {
    if (window.confirm('Are you sure you want to delete this candidate?')) {
      try {
        await axios.delete(`http://localhost:8000/api/candidates/${id}`);
        fetchCandidates(); // Refresh the list
      } catch (error) {
        console.error('Error deleting candidate:', error);
      }
    }
  };

  // Load candidates when component mounts or refresh changes
  useEffect(() => {
    fetchCandidates();
  }, [refresh]);

  if (loading) {
    return <div>Loading candidates...</div>;
  }

  return (
    <div>
      <h2>Candidates</h2>
      {candidates.length === 0 ? (
        <p>No candidates found. Add your first candidate!</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f0f0f0' }}>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Email</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Phone</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Status</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Resume</th>
              <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate.id}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{candidate.name}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{candidate.email}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{candidate.phone_number}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{candidate.current_status}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  {candidate.resume_link && (
                    <a href={candidate.resume_link} target="_blank" rel="noopener noreferrer">
                      View Resume
                    </a>
                  )}
                </td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  <button 
                    onClick={() => onEdit(candidate)}
                    style={{ marginRight: '5px', backgroundColor: '#007bff', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => deleteCandidate(candidate.id)}
                    style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CandidateList;