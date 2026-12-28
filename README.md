# AI Finance Assistant

An AI-powered Finance Assistant built using **TensorPass AI Connect**, Web Components, and the Model Context Protocol (MCP).

The assistant allows users to ask questions about financial records in natural language and retrieve information through connected finance tools.

## Features

- Outstanding customer invoices
- Customer payment status
- Pending vendor payments
- Monthly expense summaries
- Budget versus actual comparisons
- Automatic financial calculations
- Natural-language financial queries

## Technology

- TensorPass AI Connect
- AI Connect Web Components
- Model Context Protocol (MCP)
- JavaScript (ES Modules)
- Node.js
- HTML

## Sample Financial Data

This demonstration uses fictional financial records, including:

- Three customer invoices
- Three vendor payment records
- Four monthly expense categories
- Four budget versus actual comparisons

**Important:** All financial records are fictional and intended for demonstration purposes only. No real customer, company, bank, or vendor information is used.

## Example Questions

Users can ask:

1. Show all outstanding invoices.
2. Which vendor payments are pending?
3. Summarize December expenses.
4. Compare budget versus actual spending.

## Run the Project

Install the dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Open the application at:

`http://localhost:7107`

Connect your AI account through the AI Wallet to interact with the assistant.

## Project Structure

| File | Purpose |
|---|---|
| `index.html` | Finance Assistant interface and chat configuration |
| `catalog.mjs` | Sample financial records and tool definitions |
| `server.mjs` | MCP server and application server |
| `cors.mjs` | Cross-origin request handling |
| `discovery.mjs` | MCP discovery information |
| `package.json` | Project dependencies and scripts |

## About This Project

This project demonstrates how AI Connect and MCP can be used to make financial information accessible through conversational interaction.

It is a practical finance-focused demonstration built on the TensorPass AI Connect Web Components example.

**Created by:** Adnan Maqsood

**GitHub:** https://github.com/iamadnanmaqsood-maker
