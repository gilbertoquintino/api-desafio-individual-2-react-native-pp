# Desafio Individual II - React Native API App

Este projeto é uma aplicação React Native desenvolvida como parte do "Desafio Individual II". O objetivo é consumir dados de uma API pública, exibi-los em uma interface amigável utilizando **React Native Paper** e implementar navegação entre telas.

## 📱 Funcionalidades

- **Consumo de API**: Integração com a API JSONPlaceholder via **Axios**.
- **Listagem de Posts**: Exibição de posts em uma lista scrollável.
- **Detalhamento**: Navegação para uma tela de detalhes ao tocar em um item.
- **UI Moderna**: Interface construída com componentes do **React Native Paper** (Cards, Appbar, Typography).
- **Conteúdo Localizado**: Mapeamento dos dados da API para conteúdo educativo em Português.

## 🛠 Tecnologias Utilizadas

- **React Native (Expo)**: Framework base.
- **TypeScript**: Tipagem estática para maior segurança.
- **React Navigation**: Gerenciamento de rotas e navegação (Stack).
- **React Native Paper**: Biblioteca de componentes de UI (Material Design).
- **Axios**: Cliente HTTP para requisições.

## 🚀 Como Executar

1. **Clone o repositório** (ou baixe os arquivos):
   ```bash
   git clone <SEU_REPOSITORIO_URL>
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```
   > **Nota**: Se houver erros de versão nativa, execute `npx expo install --fix`.

3. **Inicie o servidor**:
   ```bash
   npx expo start
   ```
   *Se estiver no Windows e tiver problemas com scripts, use:* `cmd /c npx expo start`

4. **Teste**:
   - Use o app **Expo Go** no seu celular para escanear o QR Code.
   - Ou use um emulador Android/iOS.

## 📂 Estrutura de Pastas

- `src/services/api.ts`: Configuração da API e tratamento de dados.
- `src/screens/`: Telas da aplicação (Home e Details).
- `src/types.ts`: Definições de tipos do TypeScript.
- `App.tsx`: Ponto de entrada e configuração de Providers.
