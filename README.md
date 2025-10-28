# Extrator de Colunas XLSX Online

📄 Uma micro-ferramenta web, construída com Python (Flask) e JavaScript puro, para extrair e copiar instantaneamente os nomes das colunas (cabeçalhos) da primeira linha de qualquer arquivo Excel (.xlsx).

![Uma captura de tela da aplicação mostrando a área de upload de arquivos e um resultado de exemplo.](https://github.com/lucasrbsouza/Extrator-de-Colunas-XLSX-/blob/main/screeshots/image.png)

---

## 🎯 O Problema

Muitas vezes, ao trabalhar com planilhas, precisamos apenas da lista de nomes das colunas (o cabeçalho) como um texto simples (ex: para colar em um script SQL, em um documento ou em um script Python). Abrir o Excel, copiar a primeira linha, transpor e formatar com vírgulas é um processo manual e lento.

Esta ferramenta resolve isso: **Arraste, solte e copie.**

## ✨ Principais Funcionalidades

* **Upload Intuitivo:** Arraste e solte (`drag-and-drop`) o arquivo ou clique para selecionar.
* **Rápido e Leve:** O backend foca em ler o arquivo em memória (`BytesIO`) de forma eficiente.
* **Feedback Imediato:** A UI/UX informa o usuário sobre carregamento (`loading`), sucesso ou erros (ex: "Formato inválido").
* **Copiar com 1 Clique:** Um botão "Copiar" aparece junto ao resultado para mover a lista de colunas para a área de transferência.
* **Front-end Puro:** Sem frameworks pesados. Apenas HTML, CSS e JavaScript puros para máxima performance.

## 🏛️ Arquitetura e Boas Práticas

O projeto foi estruturado seguindo princípios de Clean Code e separação de responsabilidades (SRP) para ser simples, mas manutenível:

* **Backend (Python/Flask):**
    * `app.py`: Atua como **Controlador (Controller)**. Lida apenas com rotas HTTP, validação de requisições e respostas JSON.
    * `colum_extractor.py`: Atua como **Serviço (Service)**. Contém a lógica de negócio pura (abrir e ler o arquivo Excel), isolada do Flask.
* **Frontend (Vanilla):**
    * `index.html`: Apenas a estrutura semântica (foco em SEO e acessibilidade).
    * `style.css`: Apenas a apresentação e UX (responsivo, estados de hover/drag).
    * `main.js`: Apenas o comportamento (eventos de clique, drag, `fetch` para a API).

## 🛠️ Tecnologias Utilizadas

* **Backend:** Python 3, Flask, Openpyxl
* **Frontend:** HTML5, CSS3, JavaScript (ES6+ Vanilla)

---

## 🚀 Como Rodar Localmente:

Siga os passos abaixo para executar o projeto em sua máquina.

**1. Clone o Repositório**
Se você estiver baixando do GitHub:

```bash
git clone https://github.com/lucasrbsouza/Extrator-de-Colunas-XLSX-.git
cd Extrator-de-Colunas-XLSX-
```

**2. Crie e Ative um Ambiente Virtual (Venv)**
No terminal, dentro da pasta do projeto:

```bash
# Crie o ambiente virtual
python -m venv venv
```

```bash
# Ative o ambiente virtual (Windows)
.\venv\Scripts\activate
```

```bash
# Ative o ambiente virtual (macOS/Linux)
source venv/bin/activate
```

*(Você verá `(venv)` no início da linha do seu terminal)*

**3. Instale as Dependências**
Use o comando de instalação apontando para o seu arquivo `requiriments.txt`:

```bash
pip install -r requiriments.txt
```

**4. Execute o Servidor Flask**
Com o ambiente virtual ainda ativo, inicie a aplicação:

```bash
python app.py
```

**5. Acesse a Aplicação**
Abra seu navegador e acesse o endereço local:

```
http://127.0.0.1:5000
```

