import React, { useState, useEffect } from 'react';
import mockPatients from '../patients.json';
import './PatientsPage.css';

import PatientCard from './PatientCard';
import PatientModal from './PatientModal';
import AddPatientForm from './AddPatientForm';

const PatientsPage = () => {
  const [patients, setPatients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormVisible, setIsFormVisible] = useState(false);

  // This useEffect now reliably loads the data without any simulated errors.
  useEffect(() => {
    setTimeout(() => {
      setPatients(mockPatients);
      setIsLoading(false);
    }, 1000); // Simulate a 1-second network delay
  }, []);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const addPatient = (newPatient) => {
    setPatients([newPatient, ...patients]);
    setIsFormVisible(false);
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openModal = (patient) => setSelectedPatient(patient);
  const closeModal = () => setSelectedPatient(null);

  if (isLoading) {
    return <div className="loading">Loading patient records...</div>;
  }

  return (
    <div className="patients-page">
      <div className="controls-container">
        <input
          type="text"
          placeholder="Search patients by name..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="search-bar"
        />
        {!isFormVisible && (
          <button onClick={() => setIsFormVisible(true)} className="add-patient-button">
            + Add New Patient
          </button>
        )}
      </div>

      {isFormVisible && (
        <AddPatientForm 
          onAddPatient={addPatient} 
          onCancel={() => setIsFormVisible(false)} 
        />
      )}
      
      <div className="patient-grid">
        {filteredPatients.length > 0 ? (
          filteredPatients.map(patient => (
            <PatientCard key={patient.id} patient={patient} onViewDetails={openModal} />
          ))
        ) : (
          <p>No patients found matching your search.</p>
        )}
      </div>
      
      {selectedPatient && <PatientModal patient={selectedPatient} onClose={closeModal} />}
    </div>
  );
};

export default PatientsPage;