import { atualizarVagas } from './modules/vagas.js';
import { cadastrarCliente, listarClientes, carregarClientes } from './modules/clientes.js';
import { cadastrarVeiculo, renderizarVeiculosDoCliente, carregarVeiculos } from './modules/veiculos.js';
import { registrarEntrada, registrarSaida, listarEstacionados, carregarEstacionados } from './modules/entradaSaida.js';
import { calcularPreco } from './modules/calculoPreco.js';
import { gerarRelatorioCompleto } from './modules/relatorios.js';

// Carregar dados salvos
carregarClientes();
carregarVeiculos();
carregarEstacionados();

function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');

  if (sectionId === 'vagas') atualizarVagas();
  if (sectionId === 'clientes') listarClientes();
  if (sectionId === 'entrada') listarEstacionados();
}

// Formulário Cliente
document.getElementById('form-cliente').addEventListener('submit', (e) => {
  e.preventDefault();
  const cliente = {
    cpf: document.getElementById('cpf').value,
    nome: document.getElementById('nome').value,
    telefone: document.getElementById('telefone').value,
    rg: document.getElementById('rg').value
  };
  cadastrarCliente(cliente);
  alert('Cliente cadastrado!');
  listarClientes();
  e.target.reset();
});

// Formulário Veículo
document.getElementById('form-veiculo').addEventListener('submit', (e) => {
  e.preventDefault();
  const dados = {
    placa: document.getElementById('placa').value,
    marca: document.getElementById('marca').value,
    modelo: document.getElementById('modelo').value,
    ano: document.getElementById('ano').value,
    cor: document.getElementById('cor').value,
    tamanho: document.getElementById('tamanho').value
  };
  const cpf = document.getElementById('cpf-veiculo').value;
  
  cadastrarVeiculo(cpf, dados);
  alert('Veículo cadastrado!');
  renderizarVeiculosDoCliente(cpf, 'veiculos-cliente');
  e.target.reset();
});

// Funções Globais
window.showSection = showSection;
window.registrarEntrada = () => {
  const placa = document.getElementById('placa-entrada').value;
  if (!placa) return alert("Digite a placa!");
  registrarEntrada(placa);
  alert(`Veículo ${placa.toUpperCase()} entrou!`);
  listarEstacionados();
};

window.registrarSaida = () => {
  const placa = prompt("Digite a placa para saída:");
  if (!placa) return;
  
  const resultado = registrarSaida(placa);
  if (!resultado) return alert("Veículo não encontrado!");

  const valor = calcularPreco(resultado.tempoHoras);
  alert(`Saída registrada!\nTempo: ${resultado.tempoHoras.toFixed(2)} horas\nValor: R$ ${valor}`);
  listarEstacionados();
};

window.calcularPrecoAtual = () => {
  const horas = parseFloat(document.getElementById('horas').value);
  if (!horas) return alert("Digite as horas!");
  const valor = calcularPreco(horas);
  document.getElementById('calculo-resultado').innerHTML = `<strong>Valor: R$ ${valor}</strong>`;
};

window.gerarRelatorioCompleto = gerarRelatorioCompleto;