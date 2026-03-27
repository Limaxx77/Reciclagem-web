// =========================
// LOGIN
// =========================
function login() {
    let user = document.getElementById("username")?.value.trim();
    let pass = document.getElementById("password")?.value.trim();
    let message = document.getElementById("message");

    if (!message) return;

    if (user === "" || pass === "") {
        message.style.color = "orange";
        message.innerText = "Preencha todos os campos!";
        return;
    }

    if (user === "admin" && pass === "2000") {
        localStorage.setItem("logado", "true");

        message.style.color = "lightgreen";
        message.innerText = "Login realizado com sucesso!";

        setTimeout(() => {
            window.location.href = "./home.html";
        }, 1000);
    } else {
        message.style.color = "red";
        message.innerText = "Usuário ou senha inválidos!";
    }
}

// =========================
// LOGOUT
// =========================
function logout() {
    localStorage.removeItem("logado");
    window.location.href = "./index.html";
}

// =========================
// PROTEÇÃO DE ROTAS
// =========================
document.addEventListener("DOMContentLoaded", function () {
    const paginaAtual = window.location.pathname.split("/").pop();

    // Se estiver na home sem login, volta pro login
    if (paginaAtual === "home.html" && localStorage.getItem("logado") !== "true") {
        window.location.href = "./index.html";
        return;
    }

    // Se estiver no login já logado, manda pra home
    if ((paginaAtual === "index.html" || paginaAtual === "") && localStorage.getItem("logado") === "true") {
        // opcional: descomente se quiser redirecionar automaticamente
        // window.location.href = "./home.html";
    }

    iniciarBusca();
    animacoesBasicas();
});

// =========================
// BUSCA DOS MATERIAIS
// =========================
function iniciarBusca() {
    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");
    const resultadoBusca = document.getElementById("resultadoBusca");

    if (!searchForm || !searchInput || !resultadoBusca) return;

    const pontosDeColeta = {
        pilha: [
            { nome: "Ecoponto Central", endereco: "Rua das Flores, 123", distancia: "1.2 km" },
            { nome: "Supermercado Verde", endereco: "Av. Principal, 456", distancia: "2.5 km" }
        ],
        óleo: [
            { nome: "Posto Ambiental", endereco: "Rua do Comércio, 789", distancia: "0.8 km" }
        ],
        oleo: [
            { nome: "Posto Ambiental", endereco: "Rua do Comércio, 789", distancia: "0.8 km" }
        ],
        eletrônico: [
            { nome: "Centro de Reciclagem Tech", endereco: "Av. Tecnologia, 321", distancia: "3.1 km" },
            { nome: "Loja de Eletrônicos Recicla", endereco: "Shopping Center, Loja 45", distancia: "1.9 km" }
        ],
        eletronico: [
            { nome: "Centro de Reciclagem Tech", endereco: "Av. Tecnologia, 321", distancia: "3.1 km" },
            { nome: "Loja de Eletrônicos Recicla", endereco: "Shopping Center, Loja 45", distancia: "1.9 km" }
        ],
        bateria: [
            { nome: "Ecoponto Central", endereco: "Rua das Flores, 123", distancia: "1.2 km" }
        ],
        lâmpada: [
            { nome: "Posto Ambiental", endereco: "Rua do Comércio, 789", distancia: "0.8 km" }
        ],
        lampada: [
            { nome: "Posto Ambiental", endereco: "Rua do Comércio, 789", distancia: "0.8 km" }
        ],
        papel: [
            { nome: "Recicla Papel Norte", endereco: "Av. Ambiental, 300", distancia: "1.7 km" }
        ],
        plástico: [
            { nome: "Coleta Plástico Sul", endereco: "Rua Verde, 210", distancia: "2.1 km" }
        ],
        plastico: [
            { nome: "Coleta Plástico Sul", endereco: "Rua Verde, 210", distancia: "2.1 km" }
        ],
        vidro: [
            { nome: "Eco Vidros", endereco: "Rua Transparente, 88", distancia: "2.9 km" }
        ],
        metal: [
            { nome: "Metal Recicla", endereco: "Av. Industrial, 150", distancia: "3.0 km" }
        ]
    };

    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const query = searchInput.value.trim().toLowerCase();

        if (!query) {
            alert("Por favor, digite um item para buscar.");
            return;
        }

        const resultados = pontosDeColeta[query] || [];

        if (resultados.length > 0) {
            mostrarResultados(query, resultados);
        } else {
            resultadoBusca.innerHTML = `
                <div class="resultados">
                    <h3>Nenhum resultado para: ${query}</h3>
                    <p>Tente buscar por: pilha, óleo, eletrônico, bateria, lâmpada, papel, plástico, vidro ou metal.</p>
                </div>
            `;
            document.getElementById("resultados").scrollIntoView({ behavior: "smooth" });
        }
    });

    window.limparResultados = function () {
        resultadoBusca.innerHTML = `<p>Os resultados aparecerão aqui após a busca.</p>`;
    };

    function mostrarResultados(item, resultados) {
        let html = `
            <div class="resultados">
                <h3>Resultados para: ${item}</h3>
        `;

        resultados.forEach((ponto) => {
            html += `
                <div class="resultado-card">
                    <h4>${ponto.nome}</h4>
                    <p>📍 ${ponto.endereco}</p>
                    <p class="distancia">🚗 ${ponto.distancia}</p>
                </div>
            `;
        });

        html += `
                <button class="clear-btn" onclick="limparResultados()">Limpar Resultados</button>
            </div>
        `;

        resultadoBusca.innerHTML = html;
        document.getElementById("resultados").scrollIntoView({ behavior: "smooth" });
    }

    const placeholders = [
        "Ex: pilha, óleo, eletrônico...",
        "Ex: bateria, lâmpada, papel...",
        "Ex: vidro, plástico, metal...",
        "Ex: remédio, tinta, pneu..."
    ];

    let placeholderIndex = 0;

    setInterval(() => {
        placeholderIndex = (placeholderIndex + 1) % placeholders.length;
        searchInput.placeholder = placeholders[placeholderIndex];
    }, 3000);
}

// =========================
// GOOGLE MAPS
// =========================
window.initMap = function () {
    const mapElement = document.getElementById("map");
    if (!mapElement) return;

    const centro = { lat: -15.6014, lng: -56.0979 };

    const map = new google.maps.Map(mapElement, {
        zoom: 13,
        center: centro,
    });

    const pontos = [
        { lat: -15.6014, lng: -56.0979, nome: "Coleta Central" },
        { lat: -15.6100, lng: -56.0800, nome: "Recicla Bairro" },
        { lat: -15.5900, lng: -56.1100, nome: "Eco Ponto Verde" }
    ];

    pontos.forEach((p) => {
        const marker = new google.maps.Marker({
            position: { lat: p.lat, lng: p.lng },
            map: map,
            title: p.nome
        });

        const info = new google.maps.InfoWindow({
            content: `<h3>${p.nome}</h3>`
        });

        marker.addListener("click", () => {
            info.open(map, marker);
        });
    });
};

// =========================
// ANIMAÇÕES
// =========================
function animacoesBasicas() {
    const sections = document.querySelectorAll("section");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: "0px 0px -100px 0px"
        }
    );

    sections.forEach((section) => {
        section.style.opacity = "0";
        section.style.transform = "translateY(20px)";
        section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(section);
    });
}
function iniciarChatVendas() {
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    if (!chatForm || !chatInput || !chatMessages) return;

    chatForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const texto = chatInput.value.trim();
        if (!texto) return;

        adicionarMensagem("user", texto);
        responderChat(texto);

        chatInput.value = "";
    });

    function adicionarMensagem(tipo, texto) {
        const div = document.createElement("div");
        div.classList.add("message", tipo);

        if (tipo === "user") {
            div.innerHTML = `<strong>Você:</strong> ${texto}`;
        } else {
            div.innerHTML = `<strong>Assistente de Vendas:</strong> ${texto}`;
        }

        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function responderChat(texto) {
        const msg = texto.toLowerCase();
        let resposta = "Entendi. Pode me informar o material, a quantidade e o valor desejado?";

        if (msg.includes("vender")) {
            resposta = "Ótimo. Qual material você deseja vender? Ex: papelão, alumínio, plástico, vidro ou eletrônico.";
        } else if (msg.includes("comprar")) {
            resposta = "Perfeito. Qual material você deseja comprar e em que quantidade?";
        } else if (msg.includes("papel")) {
            resposta = "Temos interesse em papel e papelão reciclável. Informe o peso aproximado e sua localização.";
        } else if (msg.includes("plastico") || msg.includes("plástico")) {
            resposta = "Plástico reciclável tem boa procura. Informe o tipo e a quantidade disponível.";
        } else if (msg.includes("aluminio") || msg.includes("alumínio")) {
            resposta = "Alumínio é um material muito valorizado. Informe o peso e o estado do material.";
        } else if (msg.includes("vidro")) {
            resposta = "Vidro pode ser negociado. Informe se está separado por cor e a quantidade.";
        } else if (msg.includes("eletronico") || msg.includes("eletrônico")) {
            resposta = "Materiais eletrônicos podem ser vendidos para reciclagem especializada. Informe quais itens você possui.";
        } else if (msg.includes("preço") || msg.includes("preco") || msg.includes("valor")) {
            resposta = "Os valores variam conforme material, peso, estado e localização. Me diga o que você tem para negociar.";
        } else if (msg.includes("olá") || msg.includes("ola") || msg.includes("oi")) {
            resposta = "Olá! Deseja comprar ou vender materiais recicláveis?";
        }

        setTimeout(() => {
            adicionarMensagem("bot", resposta);
        }, 500);
    }
}