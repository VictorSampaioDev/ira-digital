import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <span className="footer-brand">Iracema Digital</span>
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;