import React from 'react';
import '../style/Historia.css';

function Historia() {
  return (
    <div className="container fade-in historia-container">
      <h2 className="section-title">A Lenda de Iracema</h2>
      
      <div className="card">
        <figure className="historia-figure">
          <img 
            src="https://midias-publicas.enciclopedia.itaucultural.org.br/h2uz9qw5wtbv3zrrlnv2a5xfcjms" 
            alt="Pintura de Iracema por José Maria de Medeiros" 
            referrerPolicy="no-referrer"
            className="historia-img"
          />
          <figcaption className="historia-figcaption">
            Obra: "Iracema" (1884) de José Maria de Medeiros. Fonte: Cultura Genial.
          </figcaption>
        </figure>
        
        <p className="text-content">
          Iracema, a "virgem dos lábios de mel", tinha os cabelos mais negros que a asa da graúna e mais longos que seu talhe de palmeira. O favo da jati não era doce como seu sorriso; nem a baunilha recendia no bosque como seu hálito perfumado. Ela é a guardiã do segredo da jurema e filha do pajé Araquém.
        </p>
        
        <br />
        
        <h3>Contexto Literário</h3>
        <p className="text-content">
          Publicado em 1865, "Iracema" é um dos maiores exemplos do Indianismo romântico brasileiro. José de Alencar escreveu a obra como um "poema em prosa", utilizando uma linguagem lírica e repleta de comparações com a natureza tropical para exaltar as belezas do Brasil recém-independente.
        </p>

        <h3>O Encontro e o Amor Proibido</h3>
        <p className="text-content">
          A história narra o encontro de Iracema com Martim, um guerreiro branco perdido nas matas, aliado dos pitiguaras (inimigos dos tabajaras). O amor proibido entre a indígena e o colonizador português floresce, resultando na quebra do voto de castidade de Iracema.
        </p>
        <p className="text-content">
          Dessa união nasce Moacir, o "filho da dor", que representa o primeiro cearense e a miscigenação do povo brasileiro. O romance caminha para um desfecho trágico: Iracema definha de saudade e solidão enquanto Martim parte para a guerra, falecendo logo após entregar o filho ao pai.
        </p>

        <figure className="historia-figure-secondary">
          <img 
            src="https://lh3.googleusercontent.com/p/AF1QipOq7GFG_fBvpWNQqufULLkt_UbXBwlocceDOhZ5=s680-w680-h510-rw" 
            alt="Estátua de Iracema Guardiã em Fortaleza"
            referrerPolicy="no-referrer"
            className="historia-img historia-img-secondary"
          />
          <figcaption className="historia-figcaption">
            Estátua de Iracema Guardiã, na Praia de Iracema, Fortaleza/CE. Fonte: TripAdvisor.
          </figcaption>
        </figure>

        <h3>Simbolismo e Identidade</h3>
        <p className="text-content">
          José de Alencar construiu em Iracema uma alegoria da formação do Brasil. A união da terra nativa (Iracema) com a cultura europeia (Martim) gera o brasileiro. A morte de Iracema representa o sacrifício da cultura indígena para o surgimento da nova nação, enquanto Martim, o colonizador, permanece para fundar a civilização cristã na terra conquistada.
        </p>

        <h3>Personagens Marcantes</h3>
        <ul className="text-content historia-curiosities">
          <li><strong>Araquém:</strong> Pai de Iracema e pajé dos Tabajaras, representa a tradição e a lei tribal.</li>
          <li><strong>Poti:</strong> O "Camarão", guerreiro pitiguara e amigo fiel de Martim, simboliza a fraternidade e a aliança entre nativos e colonizadores.</li>
        </ul>

        <h3>Curiosidades e Fatos</h3>
        <ul className="text-content historia-curiosities">
          <li><strong>Anagrama:</strong> O nome "Iracema" é um anagrama de "América", reforçando seu papel como representação da terra virgem conquistada.</li>
          <li><strong>A Jandaia:</strong> A ave que acompanha Iracema simboliza a conexão com a natureza. Na lenda, o canto da jandaia teria dado origem ao nome "Ceará".</li>
          <li><strong>Trilogia Indianista:</strong> O livro faz parte da famosa trilogia de Alencar, junto com "O Guarani" e "Ubirajara".</li>
          <li><strong>Moacir:</strong> O nome do filho significa "Filho da Dor" em tupi, simbolizando o sofrimento do nascimento de uma nova nação.</li>
          <li><strong>A Lagoa de Messejana:</strong> Segundo a lenda, Iracema banhava-se na Lagoa de Messejana, em Fortaleza, local que hoje abriga uma estátua em sua homenagem.</li>
        </ul>

        <br />
        <hr className="historia-divider" />
        <br />

        <div className="historia-references">
          <strong>Fontes e Referências:</strong>
          <ul className="historia-references-list">
            <li>• ALENCAR, José de. <em>Iracema</em>. 1. ed. Rio de Janeiro: Typ. de Viana & Filhos, 1865.</li>
            <li>• BOSI, Alfredo. <em>História Concisa da Literatura Brasileira</em>. São Paulo: Cultrix, 2006.</li>
            <li>• Imagens: Cultura Genial e TripAdvisor.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Historia
