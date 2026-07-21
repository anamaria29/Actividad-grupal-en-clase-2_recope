export const formatDateTime = (isoDate) =>
  new Intl.DateTimeFormat('es-CR', {
    dateStyle: 'long',
    timeStyle: 'medium',
  }).format(new Date(isoDate));

export const formatEndpoint = (endpoint) => endpoint.replace('https://', '');
