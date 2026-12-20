# Meu Shape — Android (APK)

Aplicativo pessoal de treino/hipertrofia. É um app web (HTML/CSS/JS puro, dados salvos no aparelho com `localStorage`) empacotado para Android com **Capacitor**. O APK é gerado automaticamente pelo **GitHub Actions** — você não precisa instalar Android Studio.

## Estrutura do projeto

```
meu-shape-android/
├── www/                        ← o aplicativo (arquivos web)
│   ├── index.html
│   ├── app.js
│   ├── styles.css
│   └── assets/exercises/       ← fotos dos exercícios
├── package.json                ← dependências do Capacitor
├── capacitor.config.json       ← appId, nome e webDir ("www")
└── .github/workflows/
    └── build-apk.yml           ← automação que gera o APK
```

> ⚠️ O erro da tentativa anterior ("Could not find the web assets directory: ./www") acontecia porque a pasta `www/` não existia ou estava vazia. Neste projeto ela já vem completa — não apague nem renomeie.

## Passo a passo para gerar o APK

### 1. Colocar o projeto no GitHub
1. Acesse [github.com](https://github.com) e faça login.
2. Clique em **New repository** (botão verde ou o **+** no canto superior direito).
3. Nome do repositório: `meu-shape`. Pode deixar **Private**. Clique em **Create repository**.
4. Envie **todos os arquivos e pastas** deste projeto para o repositório, mantendo a estrutura acima (inclusive a pasta oculta `.github`). Se for enviar pelo site, use **uploading an existing file** e arraste tudo de uma vez.

### 2. Rodar a geração do APK
1. No repositório, clique na aba **Actions** (no topo).
2. Na lista da esquerda, clique em **Build APK**.
3. Clique no botão **Run workflow** (à direita) e confirme em **Run workflow** de novo.
   - Se o botão não aparecer: confirme que o arquivo está exatamente em `.github/workflows/build-apk.yml` e que você está na branch `main`.
4. Aguarde alguns minutos. Quando aparecer o ✅ verde, clique na execução que terminou.

### 3. Baixar e instalar no celular
1. Na página da execução concluída, role até **Artifacts** e baixe **`meu-shape-apk-debug`** (é um `.zip`).
2. Descompacte e passe o arquivo `app-debug.apk` para o celular (ou baixe direto pelo celular).
3. Toque no APK para instalar. O Android pode pedir permissão para "instalar apps de fontes desconhecidas" — autorize para o navegador/gerenciador de arquivos que você usou.
4. Abra o **Meu Shape** pelo ícone na tela inicial. Pronto!

## Observações

- Este é um APK de **depuração (debug)**: perfeito para uso pessoal e testes. Para publicar na Play Store seria preciso gerar um pacote assinado (`.aab`), o que é um passo futuro.
- Os dados (peso, treinos, histórico, medidas) ficam salvos **no aparelho**. Use **Perfil → Exportar backup** de vez em quando para guardar uma cópia em JSON, e **Importar backup** para restaurar ou trocar de celular.
- Para atualizar o app: altere os arquivos em `www/`, envie para o GitHub e rode o workflow de novo. Instale o novo APK por cima do antigo (os dados são mantidos).
- As fotos dos exercícios ficam em `www/assets/exercises/`. Para trocar alguma, substitua o arquivo mantendo o mesmo nome (ex.: `supino-reto.jpg`).

## Rodar no computador (opcional, para testar)

```bash
cd www
python3 -m http.server 8000
# abra http://localhost:8000 no navegador
```
