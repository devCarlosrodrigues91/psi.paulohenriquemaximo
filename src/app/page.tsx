"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Instagram, Menu, X } from "lucide-react";
import { profile } from "@/config/profile";

const whatsappUrl = `https://wa.me/${profile.contact.whatsapp}?text=${encodeURIComponent(
  profile.contact.message,
)}`;

const navigation = [
  { label: "Apresentação principal", href: "#apresentacao" },
  { label: "Sobre mim", href: "#sobre-mim" },
  { label: "Minha formação", href: "#formacao" },
  { label: "Como a psicanálise pode ajudar?", href: "#como-ajuda" },
  { label: "Atendimento para adultos", href: "#adultos" },
  { label: "Atendimento para casais", href: "#casais" },
  { label: "Atendimento online", href: "#atendimento-online" },
  { label: "Entre em contato", href: "#contato" },
  { label: "Rodapé", href: "#rodape" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRootRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function closeOnOutsidePointer(event: PointerEvent) {
      if (!menuRootRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [menuOpen]);

  return (
    <main className="page-container">
      <div className="background-fixed" aria-hidden="true">
        <div
          className="background-photo"
          style={{ backgroundImage: `url("${profile.images.background}")` }}
        />
        <div className="background-shade" />
      </div>

      <header className="site-header">
        <a className="brand" href="#apresentacao">
          {profile.identity.name}
          <small>{profile.identity.title}</small>
        </a>

        <div className="site-menu" ref={menuRootRef}>
          <button
            className="menu-toggle"
            type="button"
            ref={menuButtonRef}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
          >
            <span>MENU</span>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <nav
            className="menu-panel"
            id="site-navigation"
            aria-label="Navegação principal"
            hidden={!menuOpen}
          >
            <ol className="menu-list">
              {navigation.map(({ label, href }, index) => (
                <li key={href}>
                  <a href={href} onClick={() => setMenuOpen(false)}>
                    <span className="menu-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      <section
        className="hero"
        id="apresentacao"
        aria-labelledby="presentation-title"
      >
        <div className="hero-layout">
          <div className="hero-copy">
            <span className="eyebrow">{profile.identity.eyebrow}</span>
            <h1 id="presentation-title">{profile.identity.name}</h1>
            <div className="profession">{profile.identity.title}</div>

            <div className="hero-paragraphs">
              {profile.presentation.paragraphs.map((paragraph, index) => (
                <p
                  className={index === 0 ? "hero-paragraph hero-lead" : "hero-paragraph"}
                  key={paragraph}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <a
              className="button button-outline"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.presentation.cta}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <figure className="hero-portrait">
            <Image
              src={profile.images.presentation}
              alt=""
              width={3701}
              height={5551}
              priority
              sizes="(max-width: 800px) 78vw, 36vw"
            />
          </figure>
        </div>

        <div className="hero-bottom" aria-hidden="true">
          <span>01 / 09</span>
          <span>Role para explorar</span>
        </div>
      </section>

      <section
        className="profile-section about-section"
        id="sobre-mim"
        aria-labelledby="about-title"
      >
        <div className="about-layout">
          <div className="about-copy">
            <span className="section-number">02 / SOBRE MIM</span>
            <h2 id="about-title">{profile.about.heading}</h2>
            <p className="lead">{profile.about.copy}</p>
            <p className="about-emphasis">{profile.about.emphasis}</p>

            <h3 className="subheading">Estudos</h3>
            <ul className="study-list">
              {profile.about.studies.map((study) => (
                <li key={study}>{study}</li>
              ))}
            </ul>
          </div>

          <figure className="about-portrait">
            <Image
              src={profile.images.about}
              alt=""
              width={4000}
              height={6000}
              sizes="(max-width: 800px) 80vw, 32vw"
            />
          </figure>
        </div>
      </section>

      <section
        className="profile-section formation-section"
        id="formacao"
        aria-labelledby="formation-title"
      >
        <div className="section-inner">
          <span className="section-number">03 / MINHA FORMAÇÃO</span>
          <h2 id="formation-title">{profile.formation.heading}</h2>

          <dl className="formation-details">
            <div>
              <dt>Formação</dt>
              <dd>{profile.formation.degree}</dd>
            </div>
            <div>
              <dt>Instituição</dt>
              <dd>{profile.formation.institution}</dd>
            </div>
            <div>
              <dt>Carga horária</dt>
              <dd>{profile.formation.workload}</dd>
            </div>
            <div>
              <dt>Conclusão</dt>
              <dd>{profile.formation.completed}</dd>
            </div>
          </dl>

          <div className="curriculum">
            <h3 className="subheading">{profile.formation.topicsHeading}</h3>
            <ol className="curriculum-list">
              {profile.formation.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        className="profile-section help-section"
        id="como-ajuda"
        aria-labelledby="help-title"
      >
        <div className="section-inner help-inner">
          <span className="section-number">04 / PSICANÁLISE</span>
          <h2 id="help-title">{profile.help.heading}</h2>
          <div className="help-copy">
            {profile.help.paragraphs.map((paragraph, index) => (
              <p
                className={index === 0 ? "help-lead" : undefined}
                key={paragraph}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section
        className="profile-section adults-section"
        id="adultos"
        aria-labelledby="adults-title"
      >
        <div className="service-layout">
          <div>
            <span className="section-number">05 / ATENDIMENTO</span>
            <h2 id="adults-title">{profile.adultCare.heading}</h2>
          </div>
          <ul className="service-list">
            {profile.adultCare.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="profile-section couples-section"
        id="casais"
        aria-labelledby="couples-title"
      >
        <div className="service-layout">
          <div>
            <span className="section-number">06 / ATENDIMENTO</span>
            <h2 id="couples-title">{profile.couplesCare.heading}</h2>
          </div>
          <ul className="service-list">
            {profile.couplesCare.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="profile-section online-section"
        id="atendimento-online"
        aria-labelledby="online-title"
      >
        <div className="section-inner online-inner">
          <span className="section-number">07 / MODALIDADE</span>
          <h2 id="online-title">{profile.onlineCare.heading}</h2>
          <dl className="online-details">
            <div>
              <dt>Público e modalidade</dt>
              <dd>{profile.onlineCare.audience}</dd>
            </div>
            <div>
              <dt>Atendimento</dt>
              <dd>{profile.onlineCare.privacy}</dd>
            </div>
            <div>
              <dt>Localização profissional</dt>
              <dd>{profile.onlineCare.location}</dd>
            </div>
            <div>
              <dt>Informações e agendamento</dt>
              <dd>{profile.onlineCare.scheduling}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        className="contact profile-section"
        id="contato"
        aria-labelledby="contact-title"
      >
        <span className="section-number">08 / CONTATO</span>
        <h2 id="contact-title">{profile.contact.heading}</h2>
        <a
          className="button button-whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {profile.contact.cta}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </section>

      <footer className="profile-footer" id="rodape">
        <span className="section-number">09 / RODAPÉ</span>
        <div className="footer-main">
          <div className="footer-identity">
            <strong>{profile.identity.name}</strong>
            <span>{profile.identity.title}</span>
          </div>
          <div className="footer-details">
            <span>Atendimento online para adultos e casais.</span>
            <span>{profile.onlineCare.location}</span>
            <a
              href={profile.footer.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={16} aria-hidden="true" />
              {profile.footer.instagramHandle}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{profile.footer.rights}</span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contato pelo WhatsApp"
      >
        WhatsApp
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </main>
  );
}
