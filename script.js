const projetos = [
    {
        titulo: "PodoClin",
        descricao: "Plataforma de gestão para podologia com foco em experiência do usuário.",
        link: "#"
    },
    {
        titulo: "EcoRit",
        descricao: "Branding e design de embalagem sustentável para açaí.",
        link: "#"
    },
    {
        titulo: "Móveis Multifuncionais",
        descricao: "Design de mobiliário inteligente para espaços reduzidos.",
        link: "#"
    }
];

const container = document.getElementById('lista-projetos');

function renderizarProjetos() {
    container.innerHTML = projetos.map(projeto => `
        <div class="card">
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <a href="${projeto.link}" target="_blank">Ver mais</a>
        </div>
    `).join('');
}

renderizarProjetos();