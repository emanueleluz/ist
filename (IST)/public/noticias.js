// Array de notícias
const noticias = [
  {
    id: 1,
    titulo: "Aumento de Casos de ISTs entre Jovens",
    categoria: "Saúde Pública",
    data: "28 de Março de 2026",
    resumo: "Estudos mostram aumento de 15% nos casos de infecções sexualmente transmissíveis entre jovens de 18 a 25 anos.",
    conteudo: "Segundo dados do Ministério da Saúde, houve um aumento significativo de casos de ISTs entre jovens nos últimos dois anos. Os dados indicam que a falta de informação e o uso inadequado de preservativos são os principais fatores. Especialistas recomendam campanhas de educação sexual nas escolas e universidades.",
    destaque: true
  },
  {
    id: 2,
    titulo: "Campanhas de Prevenção Incentivam Uso de Preservativos",
    categoria: "Campanhas",
    data: "25 de Março de 2026",
    resumo: "Novas campanhas governamentais buscam aumentar a conscientização sobre a importância do uso de preservativos.",
    conteudo: "O governo lançou uma série de campanhas em mídias sociais e televisão para incentivar o uso de preservativos. As campanhas focam em jovens e adultos jovens, com mensagens sobre prevenção e saúde sexual. Preservativos estão disponíveis gratuitamente em postos de saúde.",
    destaque: false
  },
  {
    id: 3,
    titulo: "Vacinação contra HPV Expande para Adultos",
    categoria: "Vacinação",
    data: "22 de Março de 2026",
    resumo: "O SUS expande a vacinação contra HPV para adultos até 45 anos, oferecendo proteção contra cânceres relacionados.",
    conteudo: "A partir de abril, a vacinação contra HPV estará disponível para adultos até 45 anos no SUS. A vacina oferece proteção contra vários tipos de HPV que podem causar cânceres. A vacinação é gratuita e pode ser feita em qualquer posto de saúde.",
    destaque: false
  },
  {
    id: 4,
    titulo: "Testagem Rápida de HIV Chega a Mais Cidades",
    categoria: "Testagem",
    data: "20 de Março de 2026",
    resumo: "Centros de Testagem e Aconselhamento expandem serviços de testes rápidos de HIV em cidades do interior.",
    conteudo: "O Ministério da Saúde está expandindo os Centros de Testagem e Aconselhamento (CTA) para cidades do interior. Os testes rápidos de HIV estão disponíveis gratuitamente e oferecem resultado em até 30 minutos. A testagem regular é importante para diagnóstico precoce.",
    destaque: false
  },
  {
    id: 5,
    titulo: "Educação Sexual nas Escolas Reduz Transmissão de ISTs",
    categoria: "Educação",
    data: "18 de Março de 2026",
    resumo: "Estudos mostram que educação sexual adequada nas escolas reduz significativamente a transmissão de ISTs.",
    conteudo: "Pesquisas internacionais demonstram que programas de educação sexual nas escolas reduzem em até 40% a transmissão de ISTs entre adolescentes. Educadores recomendam que a educação sexual seja parte obrigatória do currículo escolar, focando em prevenção e saúde.",
    destaque: false
  },
  {
    id: 6,
    titulo: "Tratamento de Sífilis com Antibióticos é Eficaz",
    categoria: "Tratamento",
    data: "15 de Março de 2026",
    resumo: "Estudos confirmam que o tratamento precoce de sífilis com antibióticos é 100% eficaz.",
    conteudo: "Pesquisadores confirmam que quando diagnosticada precocemente, a sífilis pode ser completamente curada com antibióticos. O tratamento é simples e gratuito pelo SUS. A importância da testagem regular é reforçada para detectar a doença no início.",
    destaque: false
  },
  {
    id: 7,
    titulo: "PrEP Reduz Risco de HIV em 99%",
    categoria: "Prevenção",
    data: "12 de Março de 2026",
    resumo: "Medicamento PrEP (Profilaxia Pré-Exposição) oferece proteção de 99% contra HIV quando tomado regularmente.",
    conteudo: "Estudos clínicos comprovam que o medicamento PrEP reduz o risco de transmissão de HIV em 99% quando tomado conforme prescrito. O medicamento está disponível gratuitamente no SUS para pessoas com alto risco de exposição ao HIV.",
    destaque: false
  },
  {
    id: 8,
    titulo: "Hepatite B: Vacinação Protege por Toda a Vida",
    categoria: "Vacinação",
    data: "10 de Março de 2026",
    resumo: "A vacina contra Hepatite B oferece proteção duradoura, possivelmente vitalícia.",
    conteudo: "A vacinação contra Hepatite B é oferecida gratuitamente pelo SUS e oferece proteção duradoura contra a doença. A vacina é segura e eficaz, com mais de 95% de eficácia. Crianças e adultos podem ser vacinados.",
    destaque: false
  }
];

// Função para renderizar notícias
function renderizarNoticias() {
  const container = document.getElementById('noticias-container');
  
  if (!container) return;

  // Separar notícia destaque
  const destaque = noticias.find(n => n.destaque);
  const outras = noticias.filter(n => !n.destaque);

  let html = '';

  // Renderizar notícia destaque
  if (destaque) {
    html += `
      <div class="featured-news">
        <div class="featured-news-header">
          <h2>Destaque</h2>
        </div>
        <div class="featured-news-content">
          <h3>${destaque.titulo}</h3>
          <p>${destaque.conteudo}</p>
          <div class="featured-news-meta">
            <span>${destaque.data}</span> | 
            <span class="card-category">${destaque.categoria}</span>
          </div>
        </div>
      </div>
    `;
  }

  // Renderizar outras notícias em grid
  html += '<div class="news-grid">';
  
  outras.forEach(noticia => {
    html += `
      <div class="card">
        <div class="card-header">
          <h3>${noticia.titulo}</h3>
        </div>
        <div class="card-body">
          <div class="card-date">${noticia.data}</div>
          <span class="card-category">${noticia.categoria}</span>
          <p class="card-content">${noticia.resumo}</p>
          <div class="card-footer">
            <a href="#" class="btn-leia-mais" onclick="mostrarDetalhes(${noticia.id}); return false;">Leia Mais</a>
          </div>
        </div>
      </div>
    `;
  });

  html += '</div>';
  container.innerHTML = html;
}

// Função para mostrar detalhes da notícia
function mostrarDetalhes(id) {
  const noticia = noticias.find(n => n.id === id);
  
  if (noticia) {
    alert(`${noticia.titulo}\n\n${noticia.conteudo}\n\nData: ${noticia.data}`);
  }
}

// Função para filtrar notícias por categoria
function filtrarPorCategoria(categoria) {
  const container = document.getElementById('noticias-container');
  
  if (!container) return;

  let noticiasFiltradas;
  
  if (categoria === 'todas') {
    noticiasFiltradas = noticias;
  } else {
    noticiasFiltradas = noticias.filter(n => n.categoria === categoria);
  }

  let html = '<div class="news-grid">';
  
  noticiasFiltradas.forEach(noticia => {
    html += `
      <div class="card">
        <div class="card-header">
          <h3>${noticia.titulo}</h3>
        </div>
        <div class="card-body">
          <div class="card-date">${noticia.data}</div>
          <span class="card-category">${noticia.categoria}</span>
          <p class="card-content">${noticia.resumo}</p>
          <div class="card-footer">
            <a href="#" class="btn-leia-mais" onclick="mostrarDetalhes(${noticia.id}); return false;">Leia Mais</a>
          </div>
        </div>
      </div>
    `;
  });

  html += '</div>';
  container.innerHTML = html;
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
  renderizarNoticias();
});
