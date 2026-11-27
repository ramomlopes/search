import data from './data.js';

const searchForm = document.getElementsByClassName('search-form')[0];
const searchButton = document.getElementsByClassName('search-btn')[0];
const searchInput = document.getElementsByClassName('search-input')[0];
const resultDiv = document.getElementsByClassName('status-message')[0];

const normalizePlate = (value = '') =>
  value.toString().toUpperCase().replace(/[^A-Z0-9]/g, '');

const renderMessage = (message, isError = false) => {
  resultDiv.innerHTML = '';

  const p = document.createElement('p');
  p.textContent = message;
  p.className = isError ? 'status-message status-error' : 'status-message';

  resultDiv.appendChild(p);
};

const searchVehicle = (event) => {
  if (event) event.preventDefault();

  if (!Array.isArray(data)) {
    renderMessage('Base de dados de veículos inválida.', true);
    return;
  }

  const searchTerm = normalizePlate(searchInput.value);

  if (!searchTerm) {
    renderMessage('Digite uma placa para pesquisar.', true);
    searchInput.focus();
    return;
  }

  const vehicle = data.find(
    (item) => normalizePlate(item?.placa) === searchTerm
  );

  if (vehicle) {
    renderMessage(`Veículo: ${vehicle.cod} - ${vehicle.nome}`, false);
  } else {
    renderMessage('Veículo não encontrado.', true);
  }
};

if (searchForm) {
  searchForm.addEventListener('submit', searchVehicle);
} else if (searchButton) {
  searchButton.addEventListener('click', searchVehicle);
}