import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="fade-in">
      <section className="hero">
        <h2>Iracema</h2>
        <p>A virgem dos lábios de mel. Descubra a lenda que fundou a identidade do Ceará.</p>
        <Link to="/historia">
          <button className="cta-button">Conheça a História</button>
        </Link>
      </section>

      <div className="container">
        <div className="card">
          <h3 className="section-title">O que é o Iracema Digital?</h3>
          <p className="text-content">
            Este é um projeto dedicado a celebrar uma das maiores obras da literatura brasileira: "Iracema", de José de Alencar. Mergulhe na narrativa indianista que conta o encontro entre a nativa tabajara e o colonizador português, simbolizando a gênese do povo brasileiro.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home
