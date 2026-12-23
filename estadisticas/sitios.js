/* Sitios que se miden. La clave es el valor de data-site en el script de cada sitio. */
const SITIOS = {
  estudioqr: { nombre: 'Estudio QR', url: process.env.ESTUDIOQR_URL || 'https://estudioqr.com.uy/' },
  qpropiedades: { nombre: 'QPROPIEDADES', url: process.env.QPROPIEDADES_URL || 'https://qpropiedades.estudioqr.com.uy/' },
  qcasa: { nombre: 'QCASA', url: process.env.QCASA_URL || 'https://qcasa.estudioqr.com.uy/qcasa' },
  dulce29: { nombre: 'Dulce 29', url: process.env.DULCE29_URL || 'https://dulce29.com.uy/' },
  relampago: { nombre: 'Club Relámpago', url: process.env.RELAMPAGO_URL || 'https://relampago.estudioqr.com.uy/' },
  lamalaleche: { nombre: 'La Mala Leche', url: process.env.LAMALALECHE_URL || 'https://still-hat-f113.yonybentancor.workers.dev/' },
  lamalaleche2: { nombre: 'La Mala Leche 2', url: process.env.LAMALALECHE2_URL || 'https://lamalaleche2.yonybentancor.workers.dev/' },
  furia: { nombre: 'Furia Callejera', url: process.env.FURIA_URL || 'https://furia-callejera.yonybentancor.workers.dev/' },
  alternativa: { nombre: 'Alternativa', url: process.env.ALTERNATIVA_URL || 'https://alternativa.estudioqr.com.uy/' },
  belen: { nombre: 'Belén Sagasti', url: process.env.BELEN_URL || 'https://belen.estudioqr.com.uy/' }
};

module.exports = SITIOS;
