const axios = require('axios');

const getPatientsStats = async (token) => {
  const response = await axios.get(`${process.env.PATIENTS_SERVICE_URL}/api/patients`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.patients;
};

const getPersonnelStats = async (token) => {
  const response = await axios.get(`${process.env.PERSONNEL_SERVICE_URL}/api/personnel`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.personnel;
};

const getConsultationsStats = async (token) => {
  const response = await axios.get(`${process.env.CONSULTATIONS_SERVICE_URL}/api/consultations`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.consultations;
};

module.exports = { getPatientsStats, getPersonnelStats, getConsultationsStats };
