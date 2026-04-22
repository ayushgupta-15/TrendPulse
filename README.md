# TrendPulse

TrendPulse is an internal operations intelligence platform built for fashion e-commerce businesses such as Myntra, Ajio, Nykaa Fashion, or large retail marketplaces.

It helps inventory managers, demand planners, pricing analysts, category teams, operations heads, and leadership decide:

- What to restock next
- Which SKUs to mark down
- Where to transfer stock
- Which dead inventory to liquidate
- How pricing changes may impact margin
- What forecast scenarios require action

Unlike generic student dashboards, TrendPulse is designed as a realistic enterprise operations console using believable Indian retail datasets, INR pricing, supplier lead times, inventory aging, stock cover metrics, category-level planning, and decision workflows.

## Why This Product Matters

Fashion commerce teams lose revenue and margin through operational delays:

- Stockouts during demand spikes lead to missed sales and poor customer experience.
- Excess inventory locks working capital and increases markdown pressure.
- Delayed markdown decisions reduce gross margin recovery.
- Poor forecast accuracy creates both stockout and overstock risk.
- Slow coordination across pricing, inventory, category, and planning teams delays execution.

TrendPulse centralizes these decisions into one operating system so teams can move from diagnosis to action faster.

## Core Modules

### Executive Overview

Business health dashboard with:

- Active SKUs
- Fill rate
- Revenue at stockout risk
- Forecast accuracy
- Markdown margin erosion
- Overstock capital blocked
- Top urgent operational actions

### Inventory Control Center

- Searchable, sortable SKU tables
- Days cover and reorder point logic
- Vendor lead time tracking
- Critical, overstock, healthy, and dead-stock filters
- Create PO, transfer stock, and raise alert actions
- Row-level drawer with notes, task assignment, and activity timeline

### Demand Forecast Workspace

- Historical sales vs forecast
- Next 8-week forecast view
- Confidence intervals
- Demand drivers such as seasonality, sale events, trend momentum, and price elasticity
- Scenario planning for sale events, price cuts, and trend spikes

### Pricing Optimization

- Suggested price changes
- Margin impact
- Conversion risk
- Competitor price gap
- Approve, review, and reject workflows

### Dead Stock Center

- Unsold >45 day inventory
- Liquidation recommendations
- Bundle, outlet sale, markdown, and cross-platform liquidation actions

### Decision Lab

Operational experiments such as:

- Urgency labels on product detail pages
- Auto reorder alerts vs manual alerts
- Markdown depth testing
- Supplier lead-time buffer testing

### Leadership Reports

- Weekly business review
- Supplier performance
- Forecast bias reports
- Category inventory health
- Gross margin impact summaries

## Key Decision Logic

TrendPulse is designed around operational decision rules rather than vanity metrics:

- Reorder risk is based on current stock, average daily sales, days cover, reorder point, and supplier lead time.
- Stockout risk highlights SKUs where expected demand may exceed available inventory before replenishment arrives.
- Overstock and dead-stock logic uses inventory aging, sell-through, and blocked capital.
- Markdown recommendations consider inventory age, competitor gap, margin impact, and conversion risk.
- Demand scenarios estimate how sale events, price cuts, or trend spikes may affect units and margin.
- Leadership summaries focus on decisions requiring action, not decorative charts.

## Architecture

The frontend is structured as a componentized React application with reusable dashboard, table, drawer, status, card, and chart patterns.

Current implementation:

- React app shell for internal navigation
- Shared data tables with sorting, filtering, pagination, and row drill-downs
- Mock operations dataset representing SKUs, vendors, warehouses, lead times, prices, inventory status, and decisions
- Rule-driven UI logic for reorder risk, days cover, markdown review, liquidation, and forecast scenarios
- Recharts-based visualizations for category health, forecasts, experiments, and supplier performance
- Tailwind CSS toolchain with custom enterprise UI styling

## Tech Stack

- React 18
- Tailwind CSS
- Recharts
- Lucide React
- Create React App

## Run Locally

```bash
npm install
npm start
```

The development server normally starts on `http://localhost:3000`. If that port is occupied, use another port:

```bash
PORT=3001 HOST=127.0.0.1 npm start
```

## Build

```bash
npm run build
```

## Screenshots

Add screenshots for the main workflows:

- Executive Dashboard
- Inventory Control Center
- Demand Forecast Workspace
- Pricing Optimization Module
- Dead Stock Center
- Reports & Leadership View

## Future Enhancements

- Backend APIs using Go or Node.js
- Real database integration
- Role-based access control
- CSV and Excel export
- ML forecasting engine
- Live inventory and pricing alerts
- Audit logs for approval workflows
- Supplier portal integration

## Source Structure

```text
src/
  App.js       # Application shell, data, modules, reusable components
  index.css   # Tailwind directives and enterprise UI styling
  index.js    # React entry point
tailwind.config.js
```
