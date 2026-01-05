# Minha Evolução - Weight Loss Tracker

Um aplicativo web interativo e moderno para acompanhar a evolução física através de comparações de fotos e métricas corporais.

## 🚀 Funcionalidades

- **Comparação Visual**: Slider interativo para comparar fotos de antes e depois.
- **Múltiplas Vistas**: Alternância rápida entre fotos Frontais, Costas, Lado Direito e Lado Esquerdo.
- **Métricas Interativas**: Pontos de medição na cintura e quadril com tooltips informativos.
- **Toggle de Dados**: Opção para mostrar/esconder medidas atuais e a diferença de progresso.
- **Design Premium**: Interface responsiva com Glassmorphism, animações suaves e modo escuro.

## 📂 Organização das Imagens (Assets)

Para que o código funcione corretamente, você deve criar a pasta de assets dentro de `src` e organizar as fotos seguindo exatamente esta estrutura:

```text
src/
└── assets/
    ├── Jan2026/
    │   ├── front.jpg
    │   ├── costas.jpg
    │   ├── direito.jpg
    │   └── esquerdo.jpg
    └── Nov2025/
        ├── front.jpg
        ├── costas.jpg
        ├── direito.jpg
        └── esquerdo.jpg
```

**Nota:** O projeto utiliza o `.gitignore` para não subir as fotos pessoais para o repositório, garantindo sua privacidade.

## 🛠️ Configuração e Instalação

### Pré-requisitos

- Node.js instalado (v18 ou superior recomendado).

### Instalação

1. Clone o repositório.
2. Na pasta raiz do projeto, instale as dependências:
   ```bash
   npm install
   ```

### Rodando o Projeto

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`.

## ⚙️ Tecnologias Utilizadas

- **React + TypeScript**
- **Vite** (Build tool rápida)
- **React Compare Slider** (Componente de comparação)
- **CSS3** (Flexbox, CSS Variables, Animations)
- **Google Fonts** (Fonte Outfit)

---

_Progresso constante é o segredo do sucesso._
