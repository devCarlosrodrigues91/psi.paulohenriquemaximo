"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/config/profile";

const wa = `https://wa.me/${profile.contact.whatsapp}?text=${encodeURIComponent(
  profile.contact.message
)}`;

function navigateToSection(href: string) {
  const target = document.getElementById(href.replace("#", ""));

  if (!target) return;

  const targetPosition =
    target.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top: targetPosition + 20,
    behavior: "smooth",
  });
}

function GalleryBand({
  image,
  label,
}: {
  image: string;
  label: string;
}) {
  return (
    <div
      className="gallery-band"
      aria-label={label}
      style={{ backgroundImage: `url("${image}")` }}
    >
      <span className="gallery-label">{label}</span>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = [
    ["Sobre", "#sobre"],
    ["Abordagem", "#abordagem"],
    ["Atendimento", "#atendimento"],
  ];

  return (
    <main className="page-container">

      {/* BACKGROUND GLOBAL */}
      <div className="background-fixed" aria-hidden="true">
        <div
          className="background-photo"
          style={{
            backgroundImage: `url("${profile.images.background}")`,
          }}
        />
        <div className="background-shade" />
      </div>

      {/* CABEÇALHO */}
      <header className="site-header">
        <a className="brand" href="#top">
          {profile.identity.name}
          <small>{profile.identity.title}</small>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {nav.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                navigateToSection(href);
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* MENU MOBILE */}
      {menuOpen && (
        <nav className="mobile-nav" aria-label="Navegação mobile">
          {nav.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                navigateToSection(href);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
      )}

      {/* HERO */}
      <section className="hero" id="top">
        <div className="hero-copy">
          <span className="eyebrow">
            {profile.identity.eyebrow}
          </span>

          <h1>
            {profile.identity.name.split(" ")[0]}
            <br />
            {profile.identity.name
              .split(" ")
              .slice(1)
              .join(" ")}
          </h1>

          <div className="profession">
            {profile.identity.title}
          </div>

          <p>{profile.identity.slogan}</p>

          {/* BOTÃO HERO ORIGINAL, PRESERVADO */}
          <a
            className="button button-outline"
            href="#sobre"
            onClick={(e) => {
              e.preventDefault();

              document.getElementById("sobre")?.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }}
          >
            {profile.identity.heroCta}
            <ArrowDown size={16} />
          </a>
        </div>

        <div className="hero-bottom">
          <span>01 / 07</span>
          <span>Role para explorar</span>
        </div>
      </section>

      {/* SOBRE */}
      <section
        className="section-paper section-about"
        id="sobre"
        data-gallery="0"
      >
        <div
          className="about-background"
          style={{
            backgroundImage: `url("${profile.images.gallery[0]}")`,
          }}
          aria-hidden="true"
        />

        <div className="section-grid">
          <div>
            <span className="section-number">
              01 / SOBRE
            </span>

            <h2>{profile.about.heading}</h2>
          </div>

          <div className="section-text">
            <p className="lead">
              {profile.about.copy}
            </p>

            <p className="note">
              {profile.about.detail}
            </p>

            <div className="credentials">
              {profile.education.map((item, i) => (
                <div key={item}>
                  <span>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAIXA FOTOGRÁFICA */}
      <GalleryBand
        image={profile.images.gallery[0]}
        label="Um espaço de escuta"
      />

      {/* ABORDAGEM */}
      <section
        className="section-dark section-approach"
        id="abordagem"
      >
        <div className="section-grid">
          <div>
            <span className="section-number">
              02 / ABORDAGEM
            </span>

            <h2>{profile.approach.heading}</h2>
          </div>

          <div className="section-text">
            <p className="lead">
              {profile.approach.copy}
            </p>

            <blockquote>
              “Escutar também é abrir espaço para aquilo que
              ainda não encontrou palavras.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* FAIXA FOTOGRÁFICA */}
      <GalleryBand
        image={profile.images.gallery[1]}
        label="Tempo · Presença · Reflexão"
      />

      {/* TEMAS */}
      <section className="section-paper topics">
        <div className="topics-head">
          <span className="section-number">
            03 / TEMAS
          </span>

          <h2>
            O que pode encontrar
            <br />
            espaço na escuta?
          </h2>
        </div>

        <div className="topic-list">
          {profile.topics.map((topic, i) => (
            <article className="topic" key={topic.title}>
              <span>
                {String(i + 1).padStart(2, "0")}
              </span>

              <div>
                <h3>{topic.title}</h3>
                <p>{topic.copy}</p>
              </div>

              <ArrowUpRight />
            </article>
          ))}
        </div>
      </section>

      {/* FAIXA FOTOGRÁFICA */}
      <GalleryBand
        image={profile.images.gallery[2]}
        label="Um ambiente para estar presente"
      />

      {/* ATENDIMENTO */}
      <section
        className="section-dark sessions"
        id="atendimento"
      >
        <div className="section-grid">
          <div>
            <span className="section-number">
              04 / ATENDIMENTO
            </span>

            <h2>{profile.sessions.heading}</h2>
          </div>

          <div className="section-text">
            <div className="session-details">
              <div>
                <span>Público</span>
                <strong>
                  {profile.sessions.audience}
                </strong>
              </div>

              <div>
                <span>Modalidades</span>
                <strong>
                  {profile.sessions.modalities.join(" · ")}
                </strong>
              </div>

              <div>
                <span>Duração</span>
                <strong>
                  {profile.sessions.duration}
                </strong>
              </div>

              <div>
                <span>Frequência</span>
                <strong>
                  {profile.sessions.frequency}
                </strong>
              </div>

              <div>
                <span>Localização</span>
                <strong>
                  {profile.sessions.location}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REFLEXÃO */}
      <section className="reflection">
        <span className="section-number">
          05 / REFLEXÃO
        </span>

        <h2>{profile.reflection.heading}</h2>

        <p>{profile.reflection.copy}</p>
      </section>

      {/* CONTATO */}
      <footer className="contact">
        <span className="section-number">
          06 / CONTATO
        </span>

        <h2>Vamos conversar?</h2>

        <p>
          Se deseja conhecer melhor o trabalho ou obter
          informações sobre o atendimento, entre em contato.
        </p>

        <a
          className="button button-whatsapp"
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
        >
          {profile.contact.button}
          <ArrowUpRight size={18} />
        </a>

        <div className="footer-bottom">
          <span>
            {profile.identity.name} · {profile.identity.title}
          </span>

          <span>Perfil demonstrativo</span>
        </div>
      </footer>

      {/* WHATSAPP FLUTUANTE */}
      <a
        className="floating-whatsapp"
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contato pelo WhatsApp"
      >
        WhatsApp
        <ArrowUpRight size={16} />
      </a>

    </main>
  );
}