# Incomeizi

**Gerenciador de despesas simples e intuitivo**

O **Incomeizi** foi desenvolvido para fornecer uma interface objetiva e acessível para o gerenciamento financeiro pessoal. Com ele, você pode adicionar suas despesas, registrar sua renda e visualizar rapidamente o saldo disponível.

## Recursos

- Adicione despesas com nome, descrição, valor e se entra no calculo final do saldo disponível.
- Cadastre sua renda mensal.
- Veja o saldo final automaticamente calculado.
- Interface simples e intuitiva para facilitar o controle financeiro.
- Vários temas para a interface.

## Principais tecnologias utilizadas

- [Nuxt.js](https://nuxt.com/)
- [Pinia](https://pinia.vuejs.org/)
- [daisyUI](https://daisyui.com/)
- [TypeScript](https://www.typescriptlang.org/)

## Como rodar o projeto

Requisito: Node.js 24 e npm.

1. Clone o repositório:
   ```sh
   git clone git@github.com:felipeoli7eira/incomeizi.git
   ```
2. Acesse o diretório do projeto:
   ```sh
   cd incomeizi/app
   ```
3. Instale as dependências:
   ```sh
   npm ci
   ```
4. Inicie o servidor de desenvolvimento:
   ```sh
   npm run dev
   ```
5. Acesse o projeto no navegador em `http://localhost:8000`

## Instalação e uso offline

O Incomeizi pode ser instalado pelo navegador em um computador ou dispositivo móvel. Em navegadores compatíveis, use a opção de instalar o aplicativo; no iPhone ou iPad, use **Compartilhar → Adicionar à Tela de Início** no Safari.

O funcionamento offline fica disponível depois que a versão de produção for aberta pela primeira vez com internet e os arquivos forem armazenados no dispositivo. Para testar localmente:

```sh
cd app
npm run build
npm run preview
```

O navegador exige HTTPS para instalar o aplicativo e usar o service worker, exceto em `localhost`. A opção de instalar e a experiência podem variar de acordo com o navegador e o sistema operacional.

Os dados permanecem no armazenamento local do navegador ou aplicativo instalado; não há sincronização ou backup automático. Limpar os dados do site ou remover o aplicativo pode apagar esses dados. Em alguns sistemas, a instalação pode ter armazenamento separado do navegador.

# Preview

![main.png](./docs/screenshots/main.png)
![add-expense.png](./docs/screenshots/add-expense.png)
![themes.png](./docs/screenshots/themes.png)
![main-2.png](./docs/screenshots/main-2.png)
![mobile.png](./docs/screenshots/mobile.png)
