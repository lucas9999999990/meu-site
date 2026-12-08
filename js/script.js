// Menu do celular: abre e fecha ao tocar no botão
const botaoMenu = document.querySelector('.menu-botao');
const menu = document.querySelector('.menu');

botaoMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  botaoMenu.setAttribute('aria-expanded', aberto);
  botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});

// Fecha o menu quando um link é clicado
menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', false);
  });
});

// Ano atual no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// Seções aparecem suavemente ao rolar a página
const blocos = document.querySelectorAll('.secao h2, .card, .habilidades, .formulario');
blocos.forEach((bloco) => bloco.classList.add('aparecer'));

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visivel');
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

blocos.forEach((bloco) => observador.observe(bloco));
