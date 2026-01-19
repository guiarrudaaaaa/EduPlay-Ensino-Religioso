const JOGOS = {
    'alimentos': { nome: "Banquete da Gratidão", principal: "🍽️", lista: ['🍎','🍞','🍌','🍇'] },
    'festas': { nome: "Celebração Alegre", principal: "🎈", lista: ['🎉','🎁','🍰','🎈'] },
    'divindades': { nome: "Chuva de Bênçãos", principal: "🙏", lista: ['❤️','🕊️','☀️','🙏'] },
    'espaco': { nome: "Cuidando do Sagrado", principal: "⛪", lista: ['🧹','🧼','✨','📦'] }
    // Adicione os outros conforme necessário seguindo este padrão
};

let game = {
    ativo: false, tempo: 60, pontos: 0, nivel: 1,
    id: new URLSearchParams(window.location.search).get("c") || 'alimentos'
};

window.onload = () => {
    const dados = JOGOS[game.id];
    if(!dados) return;

    document.getElementById("titulo-jogo").innerText = dados.nome;
    
    // Criar botões de ação
    const containerBotoes = document.getElementById("area-botoes");
    dados.lista.forEach(emoji => {
        const btn = document.createElement("button");
        btn.className = "card-item";
        btn.style.width = "80px";
        btn.style.padding = "10px";
        btn.innerHTML = `<span style="font-size:2rem">${emoji}</span>`;
        btn.onclick = () => spawn(emoji);
        containerBotoes.appendChild(btn);
    });

    game.ativo = true;
    const timer = setInterval(() => {
        if(!game.ativo) return clearInterval(timer);
        game.tempo--;
        atualizarHUD();
        if(game.tempo <= 0) finalizar(false);
    }, 1000);
};

function spawn(emoji) {
    if(!game.ativo) return;
    game.pontos++;

    const palco = document.getElementById("palco");
    const item = document.createElement("div");
    item.className = "floating-element";
    item.innerHTML = emoji;
    item.style.left = Math.random() * 80 + 10 + "%";
    item.style.top = Math.random() * 70 + 10 + "%";
    item.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;
    palco.appendChild(item);

    if(game.pontos >= 5) {
        if(game.nivel < 3) {
            game.nivel++; game.pontos = 0;
            alert("✨ NÍVEL " + game.nivel + "! Você está indo muito bem!");
        } else { finalizar(true); }
    }
    atualizarHUD();
}

function atualizarHUD() {
    document.getElementById("txt-tempo").innerText = `⏳ ${game.tempo}s`;
    document.getElementById("txt-pontos").innerText = `⭐ ${game.score}/5`; // Corrigir variável
    document.getElementById("txt-nivel").innerText = `NÍVEL ${game.nivel}`;
    document.getElementById("barrinha").style.width = (game.tempo / 60) * 100 + "%";
}

function finalizar(vitoria) {
    game.ativo = false;
    const tela = document.getElementById("tela-final");
    tela.style.display = "flex";
    tela.innerHTML = `
        <div class="win-box">
            <span style="font-size:6rem">${vitoria ? '🏆' : '⏰'}</span>
            <h2 style="font-size:2.5rem; color:#4f46e5">${vitoria ? 'VOCÊ VENCEU!' : 'QUASE LÁ!'}</h2>
            <p style="margin:20px 0">Parabéns por completar o desafio de ${JOGOS[game.id].nome}!</p>
            <button class="card-item" style="width:100%" onclick="location.href='index.html'">VOLTAR AO INÍCIO</button>
        </div>
    `;
}