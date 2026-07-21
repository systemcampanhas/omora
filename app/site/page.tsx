import type { Metadata } from "next";
import Link from "next/link";

type Product = {
  name: string;
  category: string;
  description: string;
  applications: string[];
  price: string;
  image: string;
  imageAlt: string;
};

const products: Product[] = [
  {
    name: "Suporte Fluxo",
    category: "Essenciais",
    description:
      "Suporte escultórico para celular, desenhado para manter a tela no ângulo certo sem ocupar visualmente o ambiente.",
    applications: [
      "mesa de trabalho",
      "cozinha",
      "cabeceira",
      "videochamadas",
      "apoio para leitura",
    ],
    price: "R$ 59",
    image: "/images/catalogo/%2001-suporte-fluxo.png",
    imageAlt:
      "Suporte Fluxo da Ormora em composição editorial com preço piloto e aplicações do produto.",
  },
  {
    name: "Nicho Nexo",
    category: "Casa",
    description:
      "Nicho modular de parede para organizar os objetos que acompanham a rotina e transformar a entrada em parte da arquitetura.",
    applications: [
      "chaves",
      "carteira",
      "óculos",
      "correspondências",
      "pequenos objetos",
      "composição de hall de entrada",
    ],
    price: "R$ 189",
    image: "/images/catalogo/02-organizador-ninho.png",
    imageAlt:
      "Nicho Nexo instalado na parede com carteira, óculos, chaves e pequena planta.",
  },
  {
    name: "Vaso Camada",
    category: "Casa",
    description:
      "Objeto escultórico construído por curvas sucessivas, com presença suficiente para funcionar com ou sem arranjo.",
    applications: [
      "aparador",
      "mesa lateral",
      "estante",
      "hall",
      "composição decorativa",
    ],
    price: "R$ 149",
    image: "/images/catalogo/04-vaso-camada.png",
    imageAlt:
      "Vaso Camada da Ormora em argila e carvão, apresentado como peça escultórica.",
  },
  {
    name: "Placa Traço",
    category: "Sob medida",
    description:
      "Placa personalizada para marcas, profissionais e espaços que precisam comunicar identidade com presença física.",
    applications: [
      "nome",
      "símbolo",
      "profissão",
      "número",
      "frase curta",
      "cores da marca",
      "acabamento em relevo",
    ],
    price: "A partir de R$ 129",
    image: "/images/catalogo/05-placa-traco.png",
    imageAlt:
      "Placa Traço personalizada com relevo e acabamento fosco em composição editorial.",
  },
  {
    name: "Separador Prisma",
    category: "Essenciais",
    description:
      "Conjunto de separadores para livros, arquivos ou prateleiras, com presença limpa e estrutural.",
    applications: [
      "livros",
      "arquivos",
      "prateleiras",
      "estrutura firme",
      "uso versátil",
      "presença discreta",
    ],
    price: "R$ 89 o par",
    image: "/images/catalogo/03-bandeja-plano.png",
    imageAlt:
      "Separador Prisma da Ormora apoiando livros em composição editorial.",
  },
  {
    name: "Bandeja Plano",
    category: "Casa",
    description:
      "Bandeja para entrada, mesa ou apoio diário, com divisões discretas para organizar objetos de rotina.",
    applications: [
      "entrada",
      "mesa",
      "apoio diário",
      "carteira",
      "chaves",
      "divisões discretas",
    ],
    price: "R$ 109",
    image: "/images/catalogo/06-bandeja-plano.png",
    imageAlt:
      "Bandeja Plano da Ormora com carteira, chaves, caneta e divisões discretas.",
  },
  {
    name: "Organizador Ninho",
    category: "Essenciais",
    description:
      "Organizador modular para canetas, pequenos objetos e cabos, pensado para manter a mesa útil e organizada.",
    applications: [
      "canetas",
      "cabos",
      "clipes",
      "mesa de trabalho",
      "módulos úteis",
      "acabamento fosco",
    ],
    price: "R$ 69",
    image: "/images/catalogo/07-organizador.png",
    imageAlt:
      "Organizador Ninho da Ormora com canetas, cabos, clipes e módulos de mesa.",
  },
];

const customOptions = [
  "nome",
  "dimensão",
  "cor",
  "placa",
  "encaixe",
  "suporte",
  "pequena adaptação funcional",
  "identidade visual",
  "série limitada",
];

const businessApplications = [
  "placas de identificação",
  "displays",
  "sinalização de balcão",
  "brindes funcionais",
  "kits de marca",
  "objetos personalizados",
  "pequenas séries corporativas",
];

const processSteps = [
  "Escolha ou descreva",
  "Validamos forma, material, cor e prazo",
  "Produzimos em pequena série",
  "Entregamos com acabamento revisado",
];

const contactConfig = {
  status: "Canal de atendimento em preparação",
  hasApprovedChannel: false,
};

const navItems = [
  ["Coleção", "#colecao"],
  ["Sob medida", "#sob-medida"],
  ["Empresas", "#empresas"],
  ["Processo", "#processo"],
  ["Sobre", "#sobre"],
];

export const metadata: Metadata = {
  title: "Ormora — Objetos com forma, função e identidade",
  description:
    "Peças autorais e personalizadas, produzidas localmente em pequenas séries.",
  alternates: {
    canonical: "/site/",
  },
  openGraph: {
    title: "Ormora — Objetos com forma, função e identidade",
    description:
      "Peças autorais e personalizadas, produzidas localmente em pequenas séries.",
    url: "https://ormora.com.br/site/",
    siteName: "Ormora",
    type: "website",
  },
};

function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      className={className}
      src="/ormora-logo-approved.png"
      alt="Ormora - Forma que permanece"
      width="1200"
      height="420"
      decoding="async"
    />
  );
}

function CommercialHeader() {
  return (
    <header className="commercial-header">
      <a className="commercial-header__brand" href="/site/" aria-label="Ormora">
        <Logo className="commercial-header__logo" />
      </a>
      <button
        className="commercial-menu-button"
        type="button"
        aria-controls="commercial-nav"
        aria-expanded="false"
        data-commercial-menu-button
      >
        <span>Menu</span>
      </button>
      <nav
        className="commercial-nav"
        id="commercial-nav"
        aria-label="Navegação comercial"
        data-commercial-nav
      >
        {navItems.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
        <a className="commercial-nav__cta" href="#contato">
          Falar com a Ormora
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="commercial-hero" aria-labelledby="commercial-hero-title">
      <div className="commercial-shell commercial-hero__grid">
        <div className="commercial-hero__copy">
          <p className="commercial-eyebrow">Coleção piloto Ormora</p>
          <h1 id="commercial-hero-title">
            Objetos com forma, função e identidade.
          </h1>
          <p>
            Peças autorais e personalizadas, produzidas localmente em pequenas
            séries.
          </p>
          <div className="commercial-actions" aria-label="Ações principais">
            <a className="commercial-button" href="#colecao">
              Conhecer a coleção
            </a>
            <a className="commercial-link" href="#sob-medida">
              Criar algo sob medida
            </a>
          </div>
        </div>
        <figure className="commercial-hero__media">
          <img
            src={products[1].image}
            alt={products[1].imageAlt}
            width="1122"
            height="1402"
            decoding="async"
          />
          <figcaption>Nicho Nexo em composição de entrada.</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="commercial-manifesto" aria-labelledby="manifesto-title">
      <div className="commercial-shell">
        <p className="commercial-eyebrow" id="manifesto-title">
          Manifesto
        </p>
        <blockquote>
          Nem tudo precisa existir em milhares. Algumas formas nascem para um
          espaço, uma rotina ou uma pessoa.
        </blockquote>
        <p>Matéria com intenção. Forma que permanece.</p>
      </div>
    </section>
  );
}

function ProductEditorial({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  return (
    <article className="commercial-product">
      <figure className="commercial-product__media">
        <img
          src={product.image}
          alt={product.imageAlt}
          width="1122"
          height="1402"
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      </figure>
      <div className="commercial-product__content">
        <p className="commercial-product__kicker">
          <span>{product.category}</span>
          <span>Coleção piloto</span>
        </p>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <ul aria-label={`Aplicações de ${product.name}`}>
          {product.applications.map((application) => (
            <li key={application}>{application}</li>
          ))}
        </ul>
        <strong>{product.price}</strong>
        <a className="commercial-button commercial-button--quiet" href="#contato">
          Consultar disponibilidade
        </a>
      </div>
    </article>
  );
}

function Catalog() {
  return (
    <section className="commercial-section" id="colecao" aria-labelledby="catalog-title">
      <div className="commercial-shell">
        <div className="commercial-section-heading">
          <p className="commercial-eyebrow">Coleção piloto</p>
          <h2 id="catalog-title">Peças para casa, rotina e presença.</h2>
          <p>
            Uma seleção inicial para validar uso, acabamento e linguagem antes
            de ampliar o catálogo.
          </p>
        </div>
        <div className="commercial-catalog">
          {products.map((product, index) => (
            <ProductEditorial
              key={product.name}
              product={product}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomWork() {
  return (
    <section
      className="commercial-section commercial-section--warm"
      id="sob-medida"
      aria-labelledby="custom-title"
    >
      <div className="commercial-shell commercial-split">
        <div>
          <p className="commercial-eyebrow">Sob medida</p>
          <h2 id="custom-title">Uma forma para uma necessidade real.</h2>
          <p>
            Alguns objetos começam por uma escolha. Outros começam por um
            problema que ainda não encontrou forma.
          </p>
        </div>
        <div className="commercial-panel">
          <ul className="commercial-token-list" aria-label="Possibilidades sob medida">
            {customOptions.map((option) => (
              <li key={option}>{option}</li>
            ))}
          </ul>
          <p>Cada pedido é analisado antes da produção.</p>
          <a className="commercial-button commercial-button--dark" href="#contato">
            Descrever uma ideia
          </a>
        </div>
      </div>
    </section>
  );
}

function Business() {
  return (
    <section className="commercial-section" id="empresas" aria-labelledby="business-title">
      <div className="commercial-shell commercial-split">
        <div>
          <p className="commercial-eyebrow">Empresas</p>
          <h2 id="business-title">
            Pequenas séries para marcas que valorizam presença.
          </h2>
        </div>
        <div className="commercial-panel commercial-panel--line">
          <ul className="commercial-application-list">
            {businessApplications.map((application) => (
              <li key={application}>{application}</li>
            ))}
          </ul>
          <a className="commercial-button commercial-button--quiet" href="#contato">
            Solicitar proposta
          </a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section
      className="commercial-section commercial-process-section"
      id="processo"
      aria-labelledby="process-title"
    >
      <div className="commercial-shell">
        <div className="commercial-section-heading">
          <p className="commercial-eyebrow">Processo</p>
          <h2 id="process-title">Clareza artesanal, precisão operacional.</h2>
        </div>
        <ol className="commercial-process">
          {processSteps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function AboutAndContact() {
  return (
    <section className="commercial-section commercial-about" id="sobre" aria-labelledby="about-title">
      <div className="commercial-shell commercial-split">
        <div>
          <p className="commercial-eyebrow">Sobre</p>
          <h2 id="about-title">Design digital, produção local e acabamento cuidadoso.</h2>
          <p>
            A Ormora combina design digital, produção local e acabamento
            cuidadoso para criar objetos que ocupam bem o mundo real.
          </p>
          <p>
            A tecnologia participa do processo. A forma, a função e a
            experiência permanecem no produto.
          </p>
        </div>
        <aside className="commercial-contact" id="contato" aria-labelledby="contact-title">
          <p className="commercial-eyebrow">Contato</p>
          <h2 id="contact-title">{contactConfig.status}</h2>
          <p>
            Os canais comerciais serão publicados depois da validação de
            atendimento. Nenhum formulário, telefone ou mensagem automática foi
            simulado nesta versão.
          </p>
          <span className="commercial-disabled-action" aria-disabled="true">
            Atendimento em preparação
          </span>
        </aside>
      </div>
    </section>
  );
}

function CommercialFooter() {
  return (
    <footer className="commercial-footer">
      <div className="commercial-shell">
        <Logo className="commercial-footer__logo" />
        <p>Forma que permanece.</p>
        <div className="commercial-footer__meta">
          <span>Coleção piloto</span>
          <span>Produtos, cores, preços e prazos sujeitos à validação.</span>
        </div>
        <Link href="/" className="commercial-footer__study">
          Conheça o estudo da Ormora
        </Link>
      </div>
    </footer>
  );
}

function MenuScript() {
  const script = `
(() => {
  const button = document.querySelector("[data-commercial-menu-button]");
  const nav = document.querySelector("[data-commercial-nav]");
  if (!button || !nav) return;
  const setOpen = (open) => {
    button.setAttribute("aria-expanded", String(open));
    nav.dataset.open = String(open);
  };
  button.addEventListener("click", () => {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setOpen(false);
      button.focus();
    }
  });
})();
`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export default function CommercialSitePage() {
  return (
    <main className="commercial-site">
      <CommercialHeader />
      <Hero />
      <Manifesto />
      <Catalog />
      <CustomWork />
      <Business />
      <Process />
      <AboutAndContact />
      <CommercialFooter />
      <MenuScript />
    </main>
  );
}
