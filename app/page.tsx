const marketSignals = [
  {
    value: "R$ 235,5 bi",
    label: "e-commerce brasileiro em 2025",
    note: "ABComm",
  },
  {
    value: "94,2 mi",
    label: "compradores online em 2025",
    note: "ABComm",
  },
  {
    value: "≈ 80%",
    label: "das vendas de PMEs no mobile",
    note: "Amostra Nuvemshop",
  },
  {
    value: "≈ 25%",
    label: "das vendas originadas em redes sociais",
    note: "Amostra Nuvemshop",
  },
];

const audiences = [
  {
    number: "01",
    title: "Casa e rotina",
    job: "Melhorar um espaço sem comprar algo genérico.",
    offer: "Organizadores, bandejas, vasos e suportes.",
  },
  {
    number: "02",
    title: "Presentes",
    job: "Dar algo pessoal, útil e visualmente marcante.",
    offer: "Peças com nome, data, cor ou mensagem breve.",
  },
  {
    number: "03",
    title: "Profissionais",
    job: "Deixar mesa, estúdio ou atendimento mais funcional.",
    offer: "Suportes, expositores, placas e kits.",
  },
  {
    number: "04",
    title: "Pequenas empresas",
    job: "Criar presença de marca em lotes menores.",
    offer: "Displays, sinalização e brindes funcionais.",
  },
];

const collections = [
  {
    name: "Essenciais",
    role: "Entrada e recorrência",
    products: "Suporte de celular, cabos, porta-canetas e marcadores.",
    price: "R$ 39–79",
    tone: "sage",
  },
  {
    name: "Casa",
    role: "Valor visual e presente",
    products: "Bandeja, cachepô, vaso decorativo e aparador de livros.",
    price: "R$ 89–189",
    tone: "clay",
  },
  {
    name: "Sob medida",
    role: "Personalização seletiva",
    products: "Nome, cor, placa, dimensão ou encaixe dentro de limites.",
    price: "R$ 129–349",
    tone: "blue",
  },
  {
    name: "Empresas",
    role: "Lotes e relacionamento",
    products: "Display, placa de balcão, kit de marca e brinde funcional.",
    price: "Sob proposta",
    tone: "charcoal",
  },
];

const launchPhases = [
  {
    weeks: "1–2",
    phase: "Fundação",
    deliverable: "Domínio, busca marcária, custos, embalagem e 9–12 SKUs.",
    gate: "Nenhum produto sem custo e prazo reais.",
  },
  {
    weeks: "3–4",
    phase: "Protótipo",
    deliverable: "Fotos, páginas, embalagem e cinco compradores-piloto.",
    gate: "Corrigir falhas antes de mídia.",
  },
  {
    weeks: "5–6",
    phase: "Lançamento suave",
    deliverable: "Site, Instagram, coleção inicial e lista de espera.",
    gate: "Medir dúvidas e fricções.",
  },
  {
    weeks: "7–10",
    phase: "Prova",
    deliverable: "Depoimentos, kits, conteúdo de uso e otimização.",
    gate: "Repetir apenas o que tem margem.",
  },
  {
    weeks: "11–13",
    phase: "Expansão",
    deliverable: "Página Empresas, prospecção e primeira colaboração.",
    gate: "Não ampliar sem demanda.",
  },
];

const sources = [
  ["ABComm — crescimento do e-commerce", "https://dados.abcomm.org/crescimento-do-ecommerce-brasileiro"],
  ["ABComm — previsão de vendas online", "https://dados.abcomm.org/previsao-de-vendas-online"],
  ["Nuvemshop — vendas mobile", "https://www.nuvemshop.com.br/blog/noticias/vendas-mobile/"],
  ["Bambu Lab — A1/A1 Combo", "https://eu.store.bambulab.com/it/products/A1"],
  ["ORVoxel", "https://orvoxel.com.br/"],
  ["Cria3D", "https://cria3d.com/"],
  ["Singularize 3D", "https://singularize.com.br/"],
];

function Mark() {
  return (
    <img
      className="mark"
      src="/ormora-mark-approved.png"
      alt=""
      aria-hidden="true"
    />
  );
}

function LogoLockup() {
  return (
    <img
      className="logo-lockup"
      src="/ormora-logo-approved.png"
      alt="Ormora - Forma que permanece"
      width="1200"
      height="420"
      decoding="async"
    />
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Ormora — voltar ao início">
          <Mark />
          <span>ormora</span>
        </a>
        <nav className="chapter-nav" aria-label="Capítulos do estudo">
          <a href="#estrategia">Estratégia</a>
          <a href="#mercado">Mercado</a>
          <a href="#marca">Marca</a>
          <a href="#identidade">Identidade</a>
          <a href="#oferta">Oferta</a>
          <a href="#lancamento">Lançamento</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero__content page-shell">
          <p className="eyebrow eyebrow--light">Estudo de marketing e identidade visual</p>
          <h1>Forma que<br />permanece.</h1>
          <p className="hero__lead">
            Uma marca de objetos autorais, úteis e personalizados — produzidos
            em pequenas séries por fabricação digital.
          </p>
          <div className="hero__actions">
            <a className="button button--light" href="#estrategia">Explorar o estudo</a>
            <a className="text-link text-link--light" href="#identidade">Ver identidade <span>↘</span></a>
          </div>
        </div>

        <div className="hero-object" aria-hidden="true">
          <div className="hero-object__ring hero-object__ring--one" />
          <div className="hero-object__ring hero-object__ring--two" />
          <div className="hero-object__ring hero-object__ring--three" />
          <div className="hero-object__core" />
          <span className="hero-object__label">matéria<br />em camadas</span>
        </div>

        <div className="hero__footer page-shell">
          <span>Direção estratégica 01</span>
          <span>20 · 07 · 2026</span>
        </div>
      </section>

      <section className="section section--porcelain" id="estrategia">
        <div className="page-shell">
          <div className="section-heading">
            <p className="eyebrow">Leitura executiva</p>
            <h2>A decisão central</h2>
          </div>
          <div className="decision-card">
            <p className="decision-card__label">Posicionamento recomendado</p>
            <p className="decision-card__statement">
              A Ormora não deve vender <em>impressão 3D</em>. Deve vender objetos
              autorais, úteis e personalizados.
            </p>
            <p>
              A tecnologia é prova de capacidade; o objeto é o produto. Essa
              inversão reduz a comparação por preço e permite ampliar os
              processos produtivos no futuro.
            </p>
          </div>

          <div className="strategy-grid">
            <article>
              <span className="strategy-grid__index">01</span>
              <h3>Categoria</h3>
              <p>Marca de objetos e presentes com design.</p>
            </article>
            <article>
              <span className="strategy-grid__index">02</span>
              <h3>Território</h3>
              <p>Casa, rotina, presente e personalização.</p>
            </article>
            <article>
              <span className="strategy-grid__index">03</span>
              <h3>Promessa</h3>
              <p>Dar forma durável a ideias e necessidades reais.</p>
            </article>
            <article>
              <span className="strategy-grid__index">04</span>
              <h3>Diferencial</h3>
              <p>Curadoria, acabamento e linguagem consistente.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--charcoal" id="mercado">
        <div className="page-shell">
          <div className="section-heading section-heading--light">
            <p className="eyebrow eyebrow--light">01 · Contexto</p>
            <h2>Mercado e oportunidade</h2>
            <p>
              Sinais adjacentes mostram um ambiente favorável. Eles não são,
              isoladamente, o tamanho do mercado de objetos impressos em 3D.
            </p>
          </div>

          <div className="metric-grid">
            {marketSignals.map((signal) => (
              <article className="metric-card" key={signal.value}>
                <strong>{signal.value}</strong>
                <p>{signal.label}</p>
                <span>{signal.note}</span>
              </article>
            ))}
          </div>

          <div className="opportunity">
            <p className="opportunity__label">A lacuna</p>
            <p>
              Muitas oficinas prometem transformar qualquer ideia em peça.
              Poucas selecionam menos produtos, fotografam melhor, nomeiam
              coleções e fazem a experiência parecer <strong>design</strong> —
              não encomenda técnica.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="publicos">
        <div className="page-shell">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">02 · Demanda</p>
              <h2>Públicos e ocasiões</h2>
            </div>
            <p>Hipóteses para refinar depois dos primeiros 30–50 pedidos.</p>
          </div>
          <div className="audience-list">
            {audiences.map((audience) => (
              <article key={audience.number}>
                <span>{audience.number}</span>
                <div>
                  <h3>{audience.title}</h3>
                  <p>{audience.job}</p>
                </div>
                <p className="audience-list__offer">{audience.offer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--porcelain" id="marca">
        <div className="page-shell">
          <div className="section-heading">
            <p className="eyebrow">03 · Estratégia</p>
            <h2>Plataforma de marca</h2>
          </div>

          <div className="brand-platform">
            <div className="brand-platform__manifesto">
              <p className="eyebrow">Frase-mãe</p>
              <blockquote>
                Para quem procura objetos pessoais e funcionais sem aparência
                industrial ou genérica, a Ormora combina design digital,
                produção local e acabamento cuidadoso.
              </blockquote>
            </div>
            <dl>
              <div><dt>Essência</dt><dd>Matéria com intenção.</dd></div>
              <div><dt>Propósito</dt><dd>Transformar ideias em objetos que ocupam bem o mundo real.</dd></div>
              <div><dt>Promessa</dt><dd>Forma, função e acabamento coerentes.</dd></div>
              <div><dt>Personalidade</dt><dd>Serena, inventiva, precisa e calorosa.</dd></div>
            </dl>
          </div>

          <div className="pillars">
            <article><span>F</span><h3>Forma</h3><p>Desenho reconhecível e proporções calmas.</p></article>
            <article><span>F</span><h3>Função</h3><p>Cada detalhe precisa justificar sua presença.</p></article>
            <article><span>I</span><h3>Identidade</h3><p>Personalização com escolhas bem curadas.</p></article>
            <article><span>C</span><h3>Cuidado</h3><p>Produção, embalagem e suporte consistentes.</p></article>
          </div>
        </div>
      </section>

      <section className="section identity" id="identidade">
        <div className="page-shell">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">04 · Direção criativa</p>
              <h2>Identidade visual</h2>
            </div>
            <p>Matéria em camadas. Objetos com presença.</p>
          </div>

          <div className="logo-stage">
            <div className="logo-stage__brand">
              <LogoLockup />
            </div>
          </div>

          <div className="logo-stage__copy">
            <p className="eyebrow">O símbolo</p>
            <p>
              Contornos sucessivos representam matéria adicionada, processo,
              continuidade e permanência — sem cubo, extrusor ou filamento.
            </p>
          </div>

          <div className="palette" aria-label="Paleta de cores da Ormora">
            <article className="palette__charcoal"><strong>Carvão</strong><span>#1B1C1A</span></article>
            <article className="palette__clay"><strong>Argila</strong><span>#B96843</span></article>
            <article className="palette__sage"><strong>Sálvia mineral</strong><span>#7C8977</span></article>
            <article className="palette__blue"><strong>Azul mineral</strong><span>#345B64</span></article>
            <article className="palette__porcelain"><strong>Porcelana</strong><span>#F3EFE7</span></article>
          </div>

          <div className="visual-rules">
            <article>
              <p className="eyebrow">Fazer</p>
              <h3>Espaço, contraste e cor com função.</h3>
              <p>Mostrar o produto no cotidiano e informar medidas com objetividade.</p>
            </article>
            <article>
              <p className="eyebrow">Evitar</p>
              <h3>Arco-íris permanente e futurismo genérico.</h3>
              <p>Sem sombras pesadas, excesso de efeitos ou aparência industrial prometida.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="oferta">
        <div className="page-shell">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">05 · Produto</p>
              <h2>Arquitetura de oferta</h2>
            </div>
            <p>Começar como coleção: 9–12 produtos, não um catálogo infinito.</p>
          </div>

          <div className="collection-grid">
            {collections.map((collection) => (
              <article className={`collection-card collection-card--${collection.tone}`} key={collection.name}>
                <div className="collection-card__object" aria-hidden="true"><span /><span /><span /></div>
                <p className="eyebrow">Ormora</p>
                <h3>{collection.name}</h3>
                <p className="collection-card__role">{collection.role}</p>
                <p>{collection.products}</p>
                <strong>{collection.price}</strong>
              </article>
            ))}
          </div>

          <p className="price-note">
            *Faixas para teste. O preço final precisa considerar material, tempo
            de máquina, falhas, acabamento, embalagem, taxas, impostos e trabalho.
          </p>
        </div>
      </section>

      <section className="section voice" id="linguagem">
        <div className="page-shell">
          <div className="section-heading section-heading--light">
            <p className="eyebrow eyebrow--light">06 · Linguagem</p>
            <h2>Identidade verbal</h2>
          </div>

          <div className="voice-grid">
            <div className="voice-grid__sample">
              <p className="eyebrow eyebrow--light">Hero do site</p>
              <p className="voice-grid__headline">Objetos com forma, função e identidade.</p>
              <p>Peças autorais e personalizadas, produzidas localmente em pequenas séries.</p>
              <span>Conhecer objetos →</span>
            </div>
            <div className="voice-grid__traits">
              <article><strong>Sereno</strong><p>Frases curtas, espaço e confiança.</p></article>
              <article><strong>Concreto</strong><p>Medidas, materiais, uso e prazo.</p></article>
              <article><strong>Inventivo</strong><p>Nomeia formas sem jargão técnico.</p></article>
              <article><strong>Caloroso</strong><p>Humano, próximo e respeitoso.</p></article>
            </div>
          </div>

          <blockquote className="manifesto">
            <p>
              Nem tudo precisa existir em milhares. Algumas formas nascem para
              um espaço, uma rotina ou uma pessoa.
            </p>
            <footer>— Manifesto Ormora</footer>
          </blockquote>
        </div>
      </section>

      <section className="section section--porcelain" id="lancamento">
        <div className="page-shell">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">07 · Execução</p>
              <h2>Plano de lançamento</h2>
            </div>
            <p>90 dias para testar produto, linguagem e operação antes de escalar.</p>
          </div>

          <ol className="timeline">
            {launchPhases.map((item) => (
              <li key={item.weeks}>
                <div className="timeline__weeks">Semanas <strong>{item.weeks}</strong></div>
                <div className="timeline__content">
                  <h3>{item.phase}</h3>
                  <p>{item.deliverable}</p>
                  <span>Gate: {item.gate}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className="final-gate">
            <p className="eyebrow eyebrow--light">Próximo gate</p>
            <h2>Validar. Prototipar. Conectar.</h2>
            <ol>
              <li>Preparar a conexão de ormora.com.br após a escolha da hospedagem.</li>
              <li>Realizar busca marcária no INPI.</li>
              <li>Definir os nove primeiros produtos.</li>
              <li>Testar três combinações de cor.</li>
              <li>Refinar o logotipo em aplicações reais.</li>
            </ol>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="page-shell">
          <div className="footer__brand">
            <img
              className="footer__logo"
              src="/ormora-logo-approved.png"
              alt="Ormora - Forma que permanece"
              width="1200"
              height="420"
              loading="lazy"
              decoding="async"
            />
            <p>Forma que permanece.</p>
          </div>
          <details>
            <summary>Fontes e escopo</summary>
            <p>
              Consulta realizada em 20 de julho de 2026. Dados de terceiros
              podem ser revisados. Públicos e preços são hipóteses para validação.
            </p>
            <ul>
              {sources.map(([label, href]) => (
                <li key={href}><a href={href} target="_blank" rel="noreferrer">{label} ↗</a></li>
              ))}
            </ul>
          </details>
          <p className="footer__note">
            Conceito preliminar — validar marca no INPI e refinar o desenho
            vetorial antes do registro definitivo.
          </p>
        </div>
      </footer>
    </main>
  );
}
