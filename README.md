# Calculadora de Energia - API

Esta é a API do projeto Calculadora de Energia. Ela foi desenvolvida para calcular o consumo de energia em kWh e o custo total com base nas leituras informadas, além de salvar e listar os dados no banco de dados MongoDB.

## 🚀 Funcionalidades

- **Cálculo Automático:** Calcula o consumo (kWh) e o custo total da fatura.
- **Armazenamento de Dados:** Salva os registros de cada mês no MongoDB.
- **Endpoints RESTful:** API pronta para comunicação com o frontend.

## 🛠 Tecnologias

- **Node.js**
- **Express.js**
- **MongoDB** (com Mongoose)
- **CORS** e **Dotenv**

## ⚙️ Como rodar o projeto

### Pré-requisitos

- Ter o [Node.js](https://nodejs.org/) instalado.
- Ter uma instância do MongoDB rodando (local na porta `27017` ou URL do MongoDB Atlas).

### Passos

1. Instale as dependências:
   ```bash
   npm install
