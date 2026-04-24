const statusSistema = document.getElementById('status-sistema');
const painel = document.getElementById('painel-alertas');
const btnDetectar = document.getElementById('btn-detectar');

statusSistema.innerText = "ALERTA DE INVASÃO!";
statusSistema.style.color = "#FF0000";
statusSistema.style.fontSize = "45px";

const sentinelasDetectadas = [
    { id: 'SN-001', distancia: '500m', nivel: 'Alto' },
    { id: 'SN-002', distancia: '1200m', nivel: 'Baixo' }
];

function criarCard(sentinela) {
    const card = document.createElement('div');
    card.className = 'card-alerta';

    card.innerHTML = `
        <h3><span class="icon-alerta">⚠️</span> SENTINELA DETECTADA</h3>
        <p>ID: <span>${sentinela.id}</span></p>
        <p>DISTÂNCIA: <span>${sentinela.distancia}</span></p>
        <p>NÍVEL: <span>${sentinela.nivel}</span></p>
    `;

    painel.appendChild(card);
}

sentinelasDetectadas.forEach(criarCard);

btnDetectar.addEventListener('click', () => {
    const idInformado = prompt("Informe o ID da nova Sentinela:");
    
    if (idInformado) {
        const novaSentinela = {
            id: idInformado.toUpperCase(),
            distancia: "800m", 
            nivel: "Crítico"
        };
        criarCard(novaSentinela);
    }
});