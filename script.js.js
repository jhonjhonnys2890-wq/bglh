document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.coracoes-container');

    if (!container) {
        console.error("❌ Não encontrei .coracoes-container no HTML!");
        return;
    }

    function criarImagemFlutuante() {
        const img = document.createElement('img');
        img.classList.add('flutuante');

        const imagens = ['garota.png', 'pinguim.png'];
        img.src = imagens[Math.floor(Math.random() * imagens.length)];

        // Tamanho
        let tamanho = Math.random() * 40 + 55;
        if (img.src.includes('garota')) tamanho = Math.random() * 35 + 65;
        img.style.width = tamanho + 'px';

        img.style.left = Math.random() * 80 + 10 + '%';

        const duracao = Math.random() * 3.5 + 5.5;
        img.style.animationDuration = duracao + 's';

        const sway = (Math.random() * 90 - 45) + 'px';
        img.style.setProperty('--sway', sway);
        img.style.setProperty('--altura', `-${Math.random() * 20 + 110}vh`);

        container.appendChild(img);
        setTimeout(() => img.remove(), duracao * 1000 + 1000);
    }

    setInterval(criarImagemFlutuante, 450);

    const botaoSim = document.querySelector('#btnSim');
    const botaoNao = document.querySelector('#btnNao');

    let movendoNao = false;

    function aplicarTamanhoFormaAleatoria() {
        if (!botaoNao) return;
        const largura = Math.floor(Math.random() * 31) + 90; // 90 a 120px
        const raio = Math.floor(Math.random() * 61) + 15; // 15% a 75%
        const rotacao = Math.floor(Math.random() * 41) - 20; // -20deg a 20deg
        botaoNao.style.width = `${largura}px`;
        botaoNao.style.borderRadius = `${raio}%`;
        botaoNao.style.transform = `rotate(${rotacao}deg)`;
    }

    function posicionarBotaoNaoAleatorio() {
        if (!botaoNao) return;
        const espaco = 10;
        botaoNao.style.bottom = 'auto';
        const maxLeft = Math.max(window.innerWidth - botaoNao.offsetWidth - espaco, espaco);
        const maxTop = Math.max(window.innerHeight - botaoNao.offsetHeight - espaco - 100, espaco);
        const esquerda = Math.floor(Math.random() * (maxLeft - espaco + 1)) + espaco;
        const topo = Math.floor(Math.random() * (maxTop - espaco + 1)) + espaco;

        botaoNao.style.left = `${esquerda}px`;
        botaoNao.style.top = `${topo}px`;
        botaoNao.style.right = 'auto';
        aplicarTamanhoFormaAleatoria();
    }

    function irParaOutraTela() {
        window.location.href = 'sim.html';
    }

    function iniciarMovimentoNao(event) {
        console.log('Botão Não acionado:', event ? event.type : 'sem evento', event && event.pointerType ? event.pointerType : 'sem pointerType');
        if (movendoNao) return;
        movendoNao = true;
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        posicionarBotaoNaoAleatorio();
        setTimeout(() => {
            movendoNao = false;
        }, 150);
    }

    function moverNaoHover() {
        if (movendoNao) return;
        posicionarBotaoNaoAleatorio();
    }

    if (botaoNao) {
        botaoNao.addEventListener('pointerenter', (event) => {
            if (event.pointerType === 'mouse') {
                moverNaoHover();
            }
        });

        botaoNao.addEventListener('click', iniciarMovimentoNao);
    }

    if (botaoSim) {
        botaoSim.addEventListener('click', irParaOutraTela);
    }
});