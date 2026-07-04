const { getPatientsStats, getPersonnelStats, getConsultationsStats } = require('../services/statsService');

// Vue d'ensemble globale
const getDashboardStats = async (req, res) => {
  const token = req.headers['authorization'].split(' ')[1];

  try {
    const [patients, personnel, consultations] = await Promise.all([
      getPatientsStats(token),
      getPersonnelStats(token),
      getConsultationsStats(token),
    ]);

    const consultationsConfirmees = consultations.filter(c => c.statut === 'confirme').length;
    const consultationsAnnulees = consultations.filter(c => c.statut === 'annule').length;

    res.status(200).json({
      total_patients: patients.length,
      total_personnel: personnel.length,
      total_consultations: consultations.length,
      consultations_confirmees: consultationsConfirmees,
      consultations_annulees: consultationsAnnulees,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Erreur lors de l\'agrégation des statistiques.' });
  }
};

// Statistiques des consultations par statut
const getConsultationsByStatus = async (req, res) => {
  const token = req.headers['authorization'].split(' ')[1];

  try {
    const consultations = await getConsultationsStats(token);

    const parStatut = consultations.reduce((acc, c) => {
      acc[c.statut] = (acc[c.statut] || 0) + 1;
      return acc;
    }, {});

    res.status(200).json({ consultations_par_statut: parStatut });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Erreur lors de la récupération des statistiques.' });
  }
};

module.exports = { getDashboardStats, getConsultationsByStatus };
