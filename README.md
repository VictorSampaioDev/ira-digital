# Iracema Digital

> Um projeto web imersivo dedicado a celebrar "Iracema", a obra-prima de José de Alencar e a identidade cultural do Ceará.

<div>
<img width="1366" height="644" alt="Image" src="https://github.com/user-attachments/assets/bb46c8cc-f431-4a4f-adc3-a6390f129336" />
</div>

##  Sobre o Projeto

O **Iracema Digital** é uma aplicação web moderna (Single Page Application) que une literatura clássica e design contemporâneo. O projeto visa apresentar a lenda da "virgem dos lábios de mel" de uma forma visualmente atraente e acessível, utilizando conceitos de UI/UX como **Glassmorphism** (efeito de vidro) e animações procedurais.

###  Funcionalidades

*   **Navegação SPA (Single Page Application):** Navegação instantânea entre as páginas "Início" e "História" sem recarregar o navegador, graças ao React Router.
*   **Design Responsivo:** Layout totalmente adaptável que oferece uma ótima experiência de leitura em celulares, tablets e desktops.
*   **Estética Moderna:** Uso de sombras suaves, gradientes, transparências (Glassmorphism) e a tipografia *Poppins* para uma leitura agradável.
*   **Background Animado:** Um fundo dinâmico e orgânico gerado via código (Canvas API) que simula o crescimento de plantas, remetendo à natureza exuberante descrita no livro.
*   **Conteúdo Rico:** Seções detalhadas sobre o contexto literário, personagens e curiosidades da obra.

##  Tecnologias Utilizadas

Este projeto foi construído com as seguintes ferramentas e bibliotecas:

*   **[React](https://react.dev/)**: Biblioteca JavaScript para construção da interface.
*   **[Vite](https://vitejs.dev/)**: Ferramenta de build de próxima geração, garantindo alta performance.
*   **[React Router DOM](https://reactrouter.com/)**: Biblioteca padrão para roteamento em React.
*   **CSS3 Moderno**: Uso de Variáveis CSS (`:root`), Flexbox e Media Queries.
*   **HTML5 Canvas**: Utilizado no componente `PlantBackground` para animações visuais.

##  Como Executar o Projeto

Siga os passos abaixo para rodar o projeto em seu ambiente local.

### Pré-requisitos

Certifique-se de ter instalado em sua máquina:
*   Node.js (Versão 14 ou superior)
*   Gerenciador de pacotes `npm` (geralmente vem com o Node) ou `yarn`.

### Passo a Passo

1.  **Clone o repositório** (ou baixe os arquivos):
    ```bash
    git clone https://github.com/seu-usuario/ira-digital.git
    cd ira-digital
    ```

2.  **Instale as dependências**:
    Abra o terminal na pasta do projeto e execute:
    ```bash
    npm install
    ```

3.  **Inicie o servidor de desenvolvimento**:
    ```bash
    npm run dev
    ```

4.  **Acesse no navegador**:
    O terminal mostrará um link local (geralmente `http://localhost:5173/`). Clique nele ou cole no seu navegador.

##  Estrutura de Pastas

*   `src/components`: Componentes reutilizáveis (Header, Footer, PlantBackground).
*   `src/pages`: Páginas principais da aplicação (Home, Historia).
*   `src/routes`: Configuração das rotas da aplicação.
*   `src/style`: Arquivos de estilo CSS globais e específicos.

## 📄 Licença

Este projeto é de código aberto e destinado a fins educacionais e culturais.

---
Desenvolvido com 💚 e React.
