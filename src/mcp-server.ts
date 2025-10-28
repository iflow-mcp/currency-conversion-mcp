#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import {
  convertCurrency,
  convertCurrencySchema,
} from "./tools/convert_currency.js";
import { getCurrencies, getCurrenciesSchema } from "./tools/get_currencies.js";
import {
  getHistoricalRates,
  getHistoricalRatesSchema,
} from "./tools/get_historical_rates.js";
import {
  getLatestRates,
  getLatestRatesSchema,
} from "./tools/get_latest_rates.js";

// Create server instance
const server = new McpServer({
  name: "Currency Converter",
  version: "1.0.0",
});

// Register tools
server.tool("convert_currency", convertCurrencySchema, async (input) =>
  convertCurrency(input as any),
);

server.tool("get_latest_rates", getLatestRatesSchema, async (input) =>
  getLatestRates(input as any),
);

server.tool("get_currencies", getCurrenciesSchema, async (input) =>
  getCurrencies(input as any),
);

server.tool(
  "get_historical_rates",
  getHistoricalRatesSchema,
  async (input) => getHistoricalRates(input as any),
);

// Start the server
const transport = new StdioServerTransport();
server.connect(transport);