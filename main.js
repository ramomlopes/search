import data from './data.js';

const searchForm = document.getElementsByClassName('search-form')[0];
const searchButton = document.getElementsByClassName('search-btn')[0];
const searchInput = document.getElementsByClassName('search-input')[0];
const resultDiv = document.getElementsByClassName('status-message')[0];
const plateSpan = document.getElementsByClassName('plate')[0];
const modelSpan = document.getElementsByClassName('model')[0];

const btnCopiar = document.querySelector('#btn-copiar');

const normalizePlate = (value = '') =>
  value.toString().toUpperCase().replace(/[^A-Z0-9]/g, '');

const renderMessage = (message, isError = false) => {
  resultDiv.innerHTML = '';

  const p = document.createElement('p');
  p.textContent = message;
  p.className = isError ? 'status-message status-error' : 'status-message';

  if(p.className.includes('status-error')) {
    p.style.color = 'red';
  }

  resultDiv.appendChild(p);
};

renderMessage('');
resultDiv.style.display = 'none';
plateSpan.style.display = 'none';
modelSpan.style.display = 'none';
btnCopiar.classList.toggle('escondido', true);

const searchVehicle = (event) => {
  if (event) event.preventDefault();
  resultDiv.style.display = 'block';

  if (!Array.isArray(data)) {
    renderMessage('Base de dados de veículos inválida.', true);
    return;
  }

  const searchTerm = normalizePlate(searchInput.value);

  if (!searchTerm) {
    plateSpan.style.display = 'none';
    modelSpan.style.display = 'none';
    btnCopiar.classList.toggle('escondido', true);
    renderMessage('DIGITE UMA PLACA PARA PESQUISAR.', true);
    searchInput.focus();
    return;
  }

  const vehicle = data.find(
    (item) => normalizePlate(item?.placa) === searchTerm
  );

  if (vehicle) {
    renderMessage(`SECRETARIA: ${vehicle.cod} - ${vehicle.nome}`, false);
    plateSpan.textContent = `Placa: ${vehicle.placa}`;
    modelSpan.textContent = `Modelo: ${vehicle.modelo}`;
    plateSpan.style.display = 'block';
    modelSpan.style.display = 'block';
    btnCopiar.classList.toggle('escondido', false);
  } else {
    renderMessage('VEÍCULO NÃO ENCONTRADO.', true);
    plateSpan.style.display = 'none';
    modelSpan.style.display = 'none';
    btnCopiar.classList.toggle('escondido', true);
  }
};

if (searchForm) {
  searchForm.addEventListener('submit', searchVehicle);
} else if (searchButton) {
  searchButton.addEventListener('click', searchVehicle);
}

btnCopiar.addEventListener('click', async () => {
  try {
    const message = resultDiv.textContent;
    await navigator.clipboard.writeText(message.slice(12));
  } catch (err) {
    console.error('Erro ao copiar o texto: ', err);
  }
});