import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  BarChart3,
  Bell,
  Boxes,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileDown,
  Filter,
  IndianRupee,
  LineChart as LineChartIcon,
  MessageSquare,
  PackagePlus,
  Search,
  Send,
  SlidersHorizontal,
  TrendingDown,
  TrendingUp,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const INR = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat('en-IN');

const inventoryRows = [
  {
    sku: 'EW-KUR-ANR-1024',
    product: 'Anarkali Kurti Set - Maroon M',
    category: 'Ethnic Wear',
    vendor: 'Jaipur Looms',
    warehouse: 'Bhiwandi FC',
    stock: 186,
    avgDailySales: 64,
    reorderPoint: 520,
    leadTime: 8,
    status: 'Critical',
    capital: 241614,
    action: 'Create PO for 1,200 units before Friday sale freeze.',
    owner: 'Nisha Rao',
  },
  {
    sku: 'EW-SAR-SLK-4407',
    product: 'Silk Saree Red M',
    category: 'Ethnic Wear',
    vendor: 'Kanchipuram Weaves',
    warehouse: 'Hoskote FC',
    stock: 42,
    avgDailySales: 11,
    reorderPoint: 120,
    leadTime: 9,
    status: 'Critical',
    capital: 209958,
    action: 'Expedite open PO and reserve units for premium channel.',
    owner: 'Aarav Mehta',
  },
  {
    sku: 'WW-DEN-HWJ-2711',
    product: 'High Waist Denim - Indigo 30',
    category: 'Western Wear',
    vendor: 'BlueThread Apparel',
    warehouse: 'Bilaspur FC',
    stock: 3820,
    avgDailySales: 74,
    reorderPoint: 620,
    leadTime: 14,
    status: 'Overstock',
    capital: 5344180,
    action: 'Approve markdown for aged size curve and stop replenishment.',
    owner: 'Meera Singh',
  },
  {
    sku: 'FT-SNK-RUN-9082',
    product: 'Running Sneakers - White 7',
    category: 'Footwear',
    vendor: 'StrideWorks',
    warehouse: 'Gurugram FC',
    stock: 284,
    avgDailySales: 93,
    reorderPoint: 650,
    leadTime: 12,
    status: 'Critical',
    capital: 880116,
    action: 'Increase PO quantity by 28% for summer sale demand.',
    owner: 'Rohit Jain',
  },
  {
    sku: 'AC-BAG-SLG-3319',
    product: 'Structured Sling Bag - Tan',
    category: 'Accessories',
    vendor: 'NCR Accessories',
    warehouse: 'Bhiwandi FC',
    stock: 1480,
    avgDailySales: 91,
    reorderPoint: 540,
    leadTime: 6,
    status: 'Healthy',
    capital: 1744920,
    action: 'Maintain current replenishment cadence.',
    owner: 'Zara Khan',
  },
  {
    sku: 'KW-FRK-PTY-6620',
    product: 'Kids Party Frock - Pink 6Y',
    category: 'Kidswear',
    vendor: 'Little Looms',
    warehouse: 'Hoskote FC',
    stock: 930,
    avgDailySales: 18,
    reorderPoint: 210,
    leadTime: 11,
    status: 'Overstock',
    capital: 1115070,
    action: 'Move 420 units to outlet sale before school reopening window.',
    owner: 'Devika Shah',
  },
  {
    sku: 'BT-LIP-MTE-5150',
    product: 'Matte Lipstick - Berry Pack',
    category: 'Beauty',
    vendor: 'GlowLabs India',
    warehouse: 'Gurugram FC',
    stock: 640,
    avgDailySales: 78,
    reorderPoint: 490,
    leadTime: 5,
    status: 'Healthy',
    capital: 383360,
    action: 'Monitor promo lift during weekend beauty event.',
    owner: 'Pooja Menon',
  },
  {
    sku: 'WW-BLZ-LIN-7102',
    product: 'Linen Blazer - Sage L',
    category: 'Western Wear',
    vendor: 'Coastal Stitch',
    warehouse: 'Bilaspur FC',
    stock: 1265,
    avgDailySales: 9,
    reorderPoint: 180,
    leadTime: 16,
    status: 'Dead Stock',
    capital: 3793735,
    action: 'Bundle with formal trousers and open outlet liquidation.',
    owner: 'Meera Singh',
  },
  {
    sku: 'AC-JWL-OXD-1198',
    product: 'Oxidised Jhumka Set',
    category: 'Accessories',
    vendor: 'Jaipur Finds',
    warehouse: 'Bhiwandi FC',
    stock: 220,
    avgDailySales: 41,
    reorderPoint: 300,
    leadTime: 7,
    status: 'Watch',
    capital: 153780,
    action: 'Transfer 180 units from Hoskote to Bhiwandi.',
    owner: 'Nisha Rao',
  },
  {
    sku: 'FT-SDL-KOL-2844',
    product: 'Kolhapuri Sandals - Brown 6',
    category: 'Footwear',
    vendor: 'Deccan Footcraft',
    warehouse: 'Hoskote FC',
    stock: 735,
    avgDailySales: 31,
    reorderPoint: 260,
    leadTime: 13,
    status: 'Healthy',
    capital: 1028265,
    action: 'Keep regional allocation for monsoon-ready edits.',
    owner: 'Rohit Jain',
  },
  {
    sku: 'EW-KUR-CTN-7362',
    product: 'Cotton Straight Kurta - Teal S',
    category: 'Ethnic Wear',
    vendor: 'Surat Cotton Co',
    warehouse: 'Gurugram FC',
    stock: 96,
    avgDailySales: 38,
    reorderPoint: 330,
    leadTime: 10,
    status: 'Critical',
    capital: 91104,
    action: 'Create PO and allocate 40 units to north region only.',
    owner: 'Aarav Mehta',
  },
  {
    sku: 'WW-DRS-MXI-6004',
    product: 'Printed Maxi Dress - Blue M',
    category: 'Western Wear',
    vendor: 'Coastal Stitch',
    warehouse: 'Bhiwandi FC',
    stock: 1760,
    avgDailySales: 27,
    reorderPoint: 340,
    leadTime: 15,
    status: 'Overstock',
    capital: 2814240,
    action: 'Test 15% markdown against western wear capsule.',
    owner: 'Meera Singh',
  },
];

const decisions = [
  {
    title: 'Restock Anarkali Kurti Set before summer sale lock',
    impact: 'Revenue at risk: ₹31.8L',
    owner: 'Inventory',
    due: 'Today 17:00',
    severity: 'Critical',
  },
  {
    title: 'Markdown High Waist Denim aged 64 days',
    impact: 'Capital blocked: ₹53.4L',
    owner: 'Pricing',
    due: 'Tomorrow',
    severity: 'High',
  },
  {
    title: 'Increase Running Sneakers PO quantity by 28%',
    impact: 'Expected sale lift: 18% during weekend event',
    owner: 'Planner',
    due: 'Apr 24',
    severity: 'High',
  },
  {
    title: 'Transfer Oxidised Jhumka stock to west demand cluster',
    impact: 'Avoids 3.2 days of regional stockout',
    owner: 'Ops',
    due: 'Apr 24',
    severity: 'Medium',
  },
  {
    title: 'Bundle Linen Blazer with formal trousers',
    impact: 'Clears 1,265 slow-moving units',
    owner: 'Category',
    due: 'Apr 26',
    severity: 'Medium',
  },
];

const overviewMetrics = [
  { label: 'Total active SKUs', value: '42,618', detail: 'Across 6 fashion groups', icon: Boxes },
  { label: 'Below reorder threshold', value: '1,284', detail: '312 are priority size curves', icon: AlertTriangle },
  { label: 'Overstock capital blocked', value: '₹18.7Cr', detail: 'Aged more than 45 days', icon: Archive },
  { label: 'Fill rate', value: '94.1%', detail: 'Last 7 days, prepaid orders', icon: CheckCircle2 },
  { label: 'Forecast accuracy', value: '86.8%', detail: 'Weighted MAPE, last 30 days', icon: LineChartIcon },
  { label: 'Revenue at stockout risk', value: '₹4.2Cr', detail: 'Next 14 days demand', icon: TrendingDown },
  { label: 'Margin erosion from markdowns', value: '₹72.6L', detail: 'Approved and pending actions', icon: IndianRupee },
];

const categoryHealth = [
  { category: 'Ethnic Wear', stockout: 18, overstock: 9, fillRate: 92 },
  { category: 'Western Wear', stockout: 7, overstock: 24, fillRate: 95 },
  { category: 'Footwear', stockout: 14, overstock: 6, fillRate: 91 },
  { category: 'Kidswear', stockout: 5, overstock: 15, fillRate: 96 },
  { category: 'Beauty', stockout: 4, overstock: 3, fillRate: 98 },
  { category: 'Accessories', stockout: 9, overstock: 8, fillRate: 94 },
];

const forecastData = [
  { period: 'May 25', actual: 165, forecast: 161, low: 151, high: 176 },
  { period: 'Jun 25', actual: 172, forecast: 169, low: 158, high: 184 },
  { period: 'Jul 25', actual: 154, forecast: 159, low: 147, high: 174 },
  { period: 'Aug 25', actual: 181, forecast: 176, low: 162, high: 193 },
  { period: 'Sep 25', actual: 238, forecast: 226, low: 209, high: 248 },
  { period: 'Oct 25', actual: 392, forecast: 374, low: 342, high: 411 },
  { period: 'Nov 25', actual: 328, forecast: 339, low: 307, high: 374 },
  { period: 'Dec 25', actual: 214, forecast: 221, low: 201, high: 244 },
  { period: 'Jan 26', actual: 148, forecast: 156, low: 139, high: 176 },
  { period: 'Feb 26', actual: 162, forecast: 166, low: 148, high: 187 },
  { period: 'Mar 26', actual: 184, forecast: 179, low: 161, high: 201 },
  { period: 'Apr 26', actual: 205, forecast: 198, low: 179, high: 223 },
  { period: 'W+1', forecast: 54, low: 47, high: 62 },
  { period: 'W+2', forecast: 61, low: 52, high: 71 },
  { period: 'W+3', forecast: 68, low: 58, high: 79 },
  { period: 'W+4', forecast: 77, low: 65, high: 90 },
  { period: 'W+5', forecast: 84, low: 70, high: 99 },
  { period: 'W+6', forecast: 91, low: 75, high: 108 },
  { period: 'W+7', forecast: 97, low: 80, high: 116 },
  { period: 'W+8', forecast: 102, low: 84, high: 122 },
];

const scenarioRows = [
  { label: 'Summer sale starts', units: '+18,400', margin: '-1.8 pp', action: 'Move PO cut-off 4 days earlier' },
  { label: '10% price cut', units: '+11,900', margin: '-3.6 pp', action: 'Apply only to aged inventory' },
  { label: 'Influencer trend spike', units: '+24,700', margin: '+0.4 pp', action: 'Reserve fast sizes XS-M' },
];

const demandDrivers = [
  { driver: 'Seasonality', value: 38, note: 'Wedding and summer ethnic demand' },
  { driver: 'Sale event', value: 27, note: 'End-of-month traffic lift' },
  { driver: 'Trend momentum', value: 21, note: 'Searches for anarkali and kurta sets' },
  { driver: 'Price elasticity', value: 14, note: 'Moderate sensitivity above ₹1,999' },
];

const pricingRows = [
  {
    product: 'High Waist Denim - Indigo 30',
    current: 2199,
    suggested: 1899,
    margin: '-2.4 pp, frees ₹53.4L',
    risk: 'Low',
    gap: '+12% vs top competitor',
    status: 'Review',
  },
  {
    product: 'Silk Saree Red M',
    current: 4999,
    suggested: 5299,
    margin: '+3.1 pp on constrained stock',
    risk: 'Medium',
    gap: '-4% vs premium marketplace',
    status: 'Approve',
  },
  {
    product: 'Running Sneakers - White 7',
    current: 3499,
    suggested: 3499,
    margin: 'Hold price, protect conversion',
    risk: 'Low',
    gap: '+1% parity',
    status: 'Approve',
  },
  {
    product: 'Linen Blazer - Sage L',
    current: 3999,
    suggested: 2999,
    margin: '-6.8 pp, clears aged stock',
    risk: 'Medium',
    gap: '+18% vs outlet benchmark',
    status: 'Review',
  },
  {
    product: 'Matte Lipstick - Berry Pack',
    current: 599,
    suggested: 649,
    margin: '+4.2 pp',
    risk: 'Medium',
    gap: '-6% vs beauty marketplace',
    status: 'Approve',
  },
];

const deadStockRows = [
  {
    sku: 'WW-BLZ-LIN-7102',
    product: 'Linen Blazer - Sage L',
    days: 72,
    units: 1265,
    value: 3793735,
    recommendation: 'Bundle with formal trousers',
    owner: 'Category',
  },
  {
    sku: 'KW-FRK-PTY-6620',
    product: 'Kids Party Frock - Pink 6Y',
    days: 58,
    units: 930,
    value: 1115070,
    recommendation: 'Move to outlet sale',
    owner: 'Category',
  },
  {
    sku: 'WW-DRS-MXI-6004',
    product: 'Printed Maxi Dress - Blue M',
    days: 51,
    units: 1760,
    value: 2814240,
    recommendation: '20% markdown for size M/L',
    owner: 'Pricing',
  },
  {
    sku: 'AC-WLT-CRD-8905',
    product: 'Card Holder - Mint',
    days: 49,
    units: 2140,
    value: 663400,
    recommendation: 'Cross-platform liquidation',
    owner: 'Ops',
  },
];

const experiments = [
  {
    test: 'Urgency label on PDP',
    audience: 'Footwear and ethnic high-demand SKUs',
    result: '+2.1% conversion',
    decision: 'Roll out to stock below 5 days cover',
    status: 'Won',
  },
  {
    test: 'Auto reorder alerts vs manual alerts',
    audience: 'Inventory managers, 12 vendors',
    result: '-18% delayed replenishment',
    decision: 'Move auto alert threshold to production',
    status: 'Won',
  },
  {
    test: 'Denim markdown depth 10% vs 15%',
    audience: 'Aged western wear inventory',
    result: '15% clears 1.4x units, margin -1.2 pp',
    decision: 'Use 15% only for >60 day inventory',
    status: 'Review',
  },
  {
    test: 'Supplier lead-time buffer by region',
    audience: 'North and west fulfillment centers',
    result: '+3.8 pp fill rate',
    decision: 'Extend to Footwear POs',
    status: 'Won',
  },
];

const reports = [
  { title: 'Weekly Business Review', cadence: 'Every Monday', owner: 'Leadership', scope: 'Revenue risk, inventory health, open decisions' },
  { title: 'Inventory Health by Category', cadence: 'Daily', owner: 'Operations', scope: 'Stock cover, ageing, replenishment status' },
  { title: 'Gross Margin Impact', cadence: 'Weekly', owner: 'Pricing', scope: 'Markdown cost, approved price moves, elasticity notes' },
  { title: 'Supplier Performance', cadence: 'Weekly', owner: 'Planning', scope: 'Lead-time adherence, fill quantity, defect returns' },
  { title: 'Forecast Bias Report', cadence: 'Monthly', owner: 'Demand Planning', scope: 'MAPE, over-forecast, under-forecast by category' },
];

const navItems = [
  { id: 'overview', label: 'Executive Overview', icon: BarChart3 },
  { id: 'inventory', label: 'Inventory Control', icon: Boxes },
  { id: 'forecast', label: 'Demand Forecast', icon: LineChartIcon },
  { id: 'pricing', label: 'Pricing Optimization', icon: IndianRupee },
  { id: 'liquidation', label: 'Dead Stock', icon: Archive },
  { id: 'experiments', label: 'Decision Lab', icon: SlidersHorizontal },
  { id: 'reports', label: 'Reports', icon: ClipboardList },
];

function getDaysCover(row) {
  return row.avgDailySales ? row.stock / row.avgDailySales : 0;
}

function statusClass(status) {
  return status.toLowerCase().replace(/\s/g, '-');
}

function MetricCard({ metric }) {
  const Icon = metric.icon;
  return (
    <section className="metric-card">
      <div className="metric-icon"><Icon size={18} /></div>
      <p>{metric.label}</p>
      <strong>{metric.value}</strong>
      <span>{metric.detail}</span>
    </section>
  );
}

function StatusPill({ status }) {
  return <span className={`status-pill ${statusClass(status)}`}>{status}</span>;
}

function Panel({ title, subtitle, action, children, className = '' }) {
  return (
    <section className={`panel ${className}`}>
      <div className="panel-header">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function AppShell({ active, setActive, children }) {
  const current = navItems.find((item) => item.id === active);
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">TP</div>
          <div>
            <h1>TrendPulse</h1>
            <p>Fashion Operations Intelligence</p>
          </div>
        </div>
        <nav>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={active === item.id ? 'active' : ''}
                onClick={() => setActive(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <p>Signed in as</p>
          <strong>Operations Control Room</strong>
          <span>India marketplace</span>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Internal platform</p>
            <h1>{current?.label}</h1>
          </div>
          <div className="topbar-actions">
            <div className="search-box">
              <Search size={16} />
              <input aria-label="Global search" placeholder="Search SKU, vendor, report" />
            </div>
            <button className="icon-button" aria-label="Notifications"><Bell size={18} /></button>
            <button className="secondary-button"><CalendarDays size={16} /> Apr 22, 2026</button>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}

function Overview() {
  return (
    <div className="page-grid">
      <div className="metrics-grid">
        {overviewMetrics.map((metric) => <MetricCard key={metric.label} metric={metric} />)}
      </div>
      <div className="two-column">
        <Panel title="Top 5 Urgent Decisions" subtitle="Sorted by projected business impact and SLA">
          <div className="decision-list">
            {decisions.map((decision, index) => (
              <article key={decision.title} className="decision-item">
                <div className="decision-rank">{index + 1}</div>
                <div>
                  <h3>{decision.title}</h3>
                  <p>{decision.impact}</p>
                  <div className="row-meta">
                    <span>{decision.owner}</span>
                    <span>{decision.due}</span>
                    <StatusPill status={decision.severity} />
                  </div>
                </div>
                <button className="secondary-button">Open</button>
              </article>
            ))}
          </div>
        </Panel>
        <Panel title="Category Health" subtitle="Stockout and overstock pressure by category">
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={categoryHealth}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="category" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="stockout" name="Stockout risk" fill="#dc2626" radius={[4, 4, 0, 0]} />
                <Bar dataKey="overstock" name="Overstock" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function DataTable({ rows, columns, onRowClick }) {
  const [sort, setSort] = useState({ key: columns[0].key, dir: 'asc' });
  const sortedRows = useMemo(() => {
    return [...rows].sort((a, b) => {
      const av = columns.find((c) => c.key === sort.key)?.value?.(a) ?? a[sort.key];
      const bv = columns.find((c) => c.key === sort.key)?.value?.(b) ?? b[sort.key];
      if (typeof av === 'number' && typeof bv === 'number') return sort.dir === 'asc' ? av - bv : bv - av;
      return sort.dir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
  }, [rows, sort, columns]);

  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>
                <button
                  onClick={() => setSort((prev) => ({
                    key: column.key,
                    dir: prev.key === column.key && prev.dir === 'asc' ? 'desc' : 'asc',
                  }))}
                >
                  {column.label}
                  <ChevronDown size={14} className={sort.key === column.key && sort.dir === 'desc' ? 'rotate' : ''} />
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row) => (
            <tr key={row.sku || row.product || row.title} onClick={() => onRowClick?.(row)}>
              {columns.map((column) => <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Inventory() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(inventoryRows[0]);
  const [page, setPage] = useState(1);
  const pageSize = 7;

  const filtered = inventoryRows.filter((row) => {
    const matchesQuery = `${row.sku} ${row.product} ${row.vendor}`.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = status === 'All' || row.status === status;
    const matchesCategory = category === 'All' || row.category === category;
    return matchesQuery && matchesStatus && matchesCategory;
  });
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pagedRows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const categories = ['All', ...new Set(inventoryRows.map((row) => row.category))];

  const columns = [
    { key: 'sku', label: 'SKU', render: (row) => <strong>{row.sku}</strong> },
    { key: 'category', label: 'Category' },
    { key: 'stock', label: 'Current Stock', render: (row) => number.format(row.stock) },
    { key: 'avgDailySales', label: 'Avg Daily Sales' },
    { key: 'daysCover', label: 'Days Cover', value: getDaysCover, render: (row) => getDaysCover(row).toFixed(1) },
    { key: 'reorderPoint', label: 'Reorder Point' },
    { key: 'leadTime', label: 'Supplier Lead Time', render: (row) => `${row.leadTime} days` },
    { key: 'status', label: 'Status', render: (row) => <StatusPill status={row.status} /> },
  ];

  return (
    <div className="content-with-drawer">
      <div className="page-grid">
        <Panel
          title="Inventory Control Center"
          subtitle="Keyboard searchable SKU operations table with sortable columns and SLA context"
          action={<button className="primary-button"><PackagePlus size={16} /> Create PO</button>}
        >
          <div className="toolbar">
            <div className="search-box large">
              <Search size={16} />
              <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search by SKU, product, vendor" />
            </div>
            <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              {['All', 'Critical', 'Overstock', 'Healthy', 'Watch', 'Dead Stock'].map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
            <button className="secondary-button"><Filter size={16} /> Vendor</button>
          </div>
          <DataTable rows={pagedRows} columns={columns} onRowClick={setSelected} />
          <div className="pagination">
            <span>{filtered.length} SKUs matched</span>
            <div>
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
              <strong>{page} / {pageCount}</strong>
              <button disabled={page === pageCount} onClick={() => setPage(page + 1)}>Next</button>
            </div>
          </div>
        </Panel>
      </div>
      <SkuDrawer row={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

function SkuDrawer({ row, onClose }) {
  if (!row) return null;
  return (
    <aside className="drawer">
      <div className="drawer-header">
        <div>
          <p>{row.sku}</p>
          <h2>{row.product}</h2>
        </div>
        <button className="icon-button" onClick={onClose} aria-label="Close drawer"><X size={18} /></button>
      </div>
      <StatusPill status={row.status} />
      <dl className="detail-grid">
        <div><dt>Warehouse</dt><dd>{row.warehouse}</dd></div>
        <div><dt>Vendor</dt><dd>{row.vendor}</dd></div>
        <div><dt>Days cover</dt><dd>{getDaysCover(row).toFixed(1)}</dd></div>
        <div><dt>Capital value</dt><dd>{INR.format(row.capital)}</dd></div>
      </dl>
      <div className="drawer-section">
        <h3>Recommended Decision</h3>
        <p>{row.action}</p>
        <div className="button-row">
          <button className="primary-button"><PackagePlus size={16} /> Create PO</button>
          <button className="secondary-button"><Send size={16} /> Transfer Stock</button>
          <button className="secondary-button"><AlertTriangle size={16} /> Raise Alert</button>
        </div>
      </div>
      <div className="drawer-section">
        <h3>Notes and Assignment</h3>
        <textarea defaultValue={`Assigned to ${row.owner}. Validate size curve before approval.`} />
        <button className="secondary-button"><Users size={16} /> Assign Task</button>
      </div>
      <div className="drawer-section">
        <h3>Activity Timeline</h3>
        <ul className="timeline">
          <li><strong>08:20</strong> Forecast service flagged reorder breach.</li>
          <li><strong>10:15</strong> Vendor lead time updated to {row.leadTime} days.</li>
          <li><strong>13:40</strong> Category team added replenishment note.</li>
        </ul>
      </div>
    </aside>
  );
}

function Forecast() {
  return (
    <div className="page-grid">
      <Panel title="Demand Forecast Workspace" subtitle="Selected category: Ethnic Wear. Values shown in thousand units.">
        <div className="chart-wrap tall">
          <ResponsiveContainer width="100%" height={380}>
            <ComposedChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="period" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="high" name="Upper confidence" fill="#dbeafe" stroke="#bfdbfe" />
              <Area type="monotone" dataKey="low" name="Lower confidence" fill="#ffffff" stroke="#e5e7eb" />
              <Line type="monotone" dataKey="actual" name="Actual sales" stroke="#111827" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="forecast" name="Forecast" stroke="#2563eb" strokeWidth={2} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Panel>
      <div className="two-column">
        <Panel title="Demand Drivers" subtitle="Model contribution for next 8 weeks">
          <div className="driver-list">
            {demandDrivers.map((driver) => (
              <div key={driver.driver} className="driver-row">
                <div>
                  <strong>{driver.driver}</strong>
                  <p>{driver.note}</p>
                </div>
                <div className="driver-meter"><span style={{ width: `${driver.value}%` }} /></div>
                <b>{driver.value}%</b>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Scenario Planner" subtitle="Expected operational effect if scenario is approved">
          <div className="scenario-list">
            {scenarioRows.map((row) => (
              <article key={row.label}>
                <h3>{row.label}</h3>
                <div className="row-meta">
                  <span>Units {row.units}</span>
                  <span>Margin {row.margin}</span>
                </div>
                <p>{row.action}</p>
              </article>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Pricing() {
  const columns = [
    { key: 'product', label: 'Product', render: (row) => <strong>{row.product}</strong> },
    { key: 'current', label: 'Current Price', render: (row) => INR.format(row.current) },
    { key: 'suggested', label: 'Suggested Price', render: (row) => INR.format(row.suggested) },
    { key: 'margin', label: 'Margin Impact' },
    { key: 'risk', label: 'Conversion Risk', render: (row) => <StatusPill status={row.risk} /> },
    { key: 'gap', label: 'Competitor Gap' },
    {
      key: 'actions',
      label: 'Action',
      render: () => (
        <div className="table-actions">
          <button title="Approve price change"><CheckCircle2 size={16} /></button>
          <button title="Send for review"><MessageSquare size={16} /></button>
          <button title="Reject"><XCircle size={16} /></button>
        </div>
      ),
    },
  ];
  return (
    <Panel title="Pricing Optimization Module" subtitle="Recommendations combine margin, inventory age, competitor gap, and conversion risk">
      <DataTable rows={pricingRows} columns={columns} />
    </Panel>
  );
}

function Liquidation() {
  const totalValue = deadStockRows.reduce((sum, row) => sum + row.value, 0);
  return (
    <div className="page-grid">
      <div className="metrics-grid compact">
        <MetricCard metric={{ label: 'Unsold > 45 days', value: '6,095 units', detail: 'Across 42 SKUs', icon: Archive }} />
        <MetricCard metric={{ label: 'Liquidation value', value: INR.format(totalValue), detail: 'At current selling price', icon: IndianRupee }} />
        <MetricCard metric={{ label: 'Recommended markdown pool', value: '₹48.1L', detail: 'Requires pricing approval', icon: TrendingDown }} />
      </div>
      <Panel title="Dead Stock Liquidation Center" subtitle="SKUs with no sale movement beyond 45 days">
        <div className="liquidation-grid">
          {deadStockRows.map((row) => (
            <article key={row.sku} className="liquidation-card">
              <div>
                <p>{row.sku}</p>
                <h3>{row.product}</h3>
              </div>
              <dl>
                <div><dt>Age</dt><dd>{row.days} days</dd></div>
                <div><dt>Units</dt><dd>{number.format(row.units)}</dd></div>
                <div><dt>Value</dt><dd>{INR.format(row.value)}</dd></div>
              </dl>
              <strong>{row.recommendation}</strong>
              <div className="button-row">
                <button className="secondary-button">Review</button>
                <button className="primary-button">Approve</button>
              </div>
            </article>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function DecisionLab() {
  return (
    <div className="page-grid">
      <Panel title="Experimentation / Decision Lab" subtitle="Validated changes before operational rollout">
        <div className="experiment-grid">
          {experiments.map((experiment) => (
            <article key={experiment.test} className="experiment-card">
              <div className="card-row">
                <h3>{experiment.test}</h3>
                <StatusPill status={experiment.status} />
              </div>
              <p>{experiment.audience}</p>
              <strong>{experiment.result}</strong>
              <span>{experiment.decision}</span>
            </article>
          ))}
        </div>
      </Panel>
      <Panel title="Experiment Impact Trend" subtitle="Measured operational impact, not vanity conversion claims">
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={[
              { week: 'W1', delayed: 41, conversion: 0.4 },
              { week: 'W2', delayed: 36, conversion: 0.8 },
              { week: 'W3', delayed: 31, conversion: 1.3 },
              { week: 'W4', delayed: 29, conversion: 2.1 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line dataKey="delayed" name="Delayed replenishments" stroke="#dc2626" strokeWidth={2} />
              <Line dataKey="conversion" name="Conversion lift %" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </div>
  );
}

function Reports() {
  return (
    <div className="page-grid">
      <Panel title="Reports & Leadership View" subtitle="Exportable operating summaries for weekly and monthly business reviews">
        <div className="report-grid">
          {reports.map((report) => (
            <article key={report.title} className="report-card">
              <FileDown size={20} />
              <h3>{report.title}</h3>
              <p>{report.scope}</p>
              <div className="row-meta">
                <span>{report.cadence}</span>
                <span>{report.owner}</span>
              </div>
              <button className="secondary-button"><FileDown size={16} /> Export CSV</button>
            </article>
          ))}
        </div>
      </Panel>
      <Panel title="Supplier Performance Snapshot" subtitle="Leadership focus: delayed supply and short shipments">
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={[
              { supplier: 'Jaipur Looms', onTime: 91, fill: 96 },
              { supplier: 'StrideWorks', onTime: 84, fill: 93 },
              { supplier: 'Coastal Stitch', onTime: 76, fill: 89 },
              { supplier: 'GlowLabs', onTime: 96, fill: 98 },
              { supplier: 'Little Looms', onTime: 81, fill: 90 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="supplier" tick={{ fontSize: 11 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area dataKey="onTime" name="On-time %" fill="#dbeafe" stroke="#2563eb" />
              <Area dataKey="fill" name="Fill quantity %" fill="#dcfce7" stroke="#16a34a" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Panel>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState('overview');
  const pages = {
    overview: <Overview />,
    inventory: <Inventory />,
    forecast: <Forecast />,
    pricing: <Pricing />,
    liquidation: <Liquidation />,
    experiments: <DecisionLab />,
    reports: <Reports />,
  };
  return (
    <AppShell active={active} setActive={setActive}>
      {pages[active]}
    </AppShell>
  );
}
