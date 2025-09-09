import React, { useState } from 'react';
import CandidateList from './components/CandidateList';
import CandidateForm from './components/CandidateForm';
import './App.css';

function App() {
  const [editingCandidate, setEditingCandidate] = useState(null);
  const [refresh, setRefresh] = useState(0);

  // Handle when user wants to edit a candidate
  const handleEdit = (candidate) => {
    setEditingCandidate(candidate);
  };

  // Handle when form is saved (add or edit)
  const handleSave = () => {
    setEditingCandidate(null); // Close the form
    setRefresh(refresh + 1); // Trigger refresh of candidate list
  };

  // Handle cancel editing
  const handleCancel = () => {
    setEditingCandidate(null);
  };

  return (
    <div className="App">
      <header style={{ 
        backgroundColor: '#343a40', 
        color: 'white', 
        padding: '20px', 
        textAlign: 'center' 
      }}>
        <h1>Candidate Management System</h1>
        <p>Candidate Management Portal</p>
      </header>

      <main style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '20px' 
      }}>
        {/* Candidate Form */}
        <CandidateForm
          candidate={editingCandidate}
          onSave={handleSave}
          onCancel={handleCancel}
        />

        {/* Candidate List */}
        <CandidateList
          onEdit={handleEdit}
          onRefresh={handleSave}
          refresh={refresh}
        />
      </main>
    </div>
  );
}

export default App;