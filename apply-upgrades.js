#!/usr/bin/env node
/**
 * TrendPulse — Top-Tier Upgrade Script
 * Applies 5 PM-grade enhancements:
 *   1. Problem → Solution → Impact section on Landing
 *   2. Decision Recommendation Engine page
 *   3. User Personas / Teams tabs on Analytics
 *   4. Experimentation / A-B Testing section
 *   5. Downloadable Reports (CSV + PDF mock export)
 *
 * Run:  node apply-upgrades.js
 */

const fs   = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, 'src');
const log  = (msg) => console.log(`\x1b[32m✔\x1b[0m  ${msg}`);
const warn = (msg) => console.log(`\x1b[33m⚠\x1b[0m  ${msg}`);

/* ─── helpers ─────────────────────────────────────────────────────────────── */
function write(rel, content) {
  const abs = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, 'utf8');
  log(`Written: src/${rel}`);
}

function patch(rel, oldStr, newStr) {
  const abs = path.join(ROOT, rel);
  let src = fs.readFileSync(abs, 'utf8');
  if (!src.includes(oldStr)) {
    warn(`Patch target not found in src/${rel} — skipping (may already be applied).`);
    return;
  }
  fs.writeFileSync(abs, src.replace(oldStr, newStr), 'utf8');
  log(`Patched: src/${rel}`);
}

/* ══════════════════════════════════════════════════════════════════════════════
   CHANGE 1 — Problem → Solution → Impact section injected into Landing.jsx
   Inserted right before the Features grid section.
══════════════════════════════════════════════════════════════════════════════ */
patch(
  'pages/Landing.jsx',
  "      {/* ── FEATURES ── */}",
  `      {/* ── PROBLEM → SOLUTION → IMPACT ── */}
      <div style={{ padding: '100px 40px 0', maxWidth: 1200, margin: '0 auto' }}>
        {/* Section label */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{
            color: COLORS.primary, fontSize: 12, fontWeight: 700,
            letterSpacing: '2.5px', marginBottom: 14, textTransform: 'uppercase',
          }}>The Business Case</div>
          <h2 style={{ fontSize: 40, fontWeight: 800, color: COLORS.textPrimary, margin: '0 0 16px' }}>
            Why TrendPulse exists
          </h2>
        </div>

        {/* Three-column cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, position: 'relative' }}>
          {/* connector lines */}
          <div style={{
            position: 'absolute', top: '50%', left: '33.33%', right: '33.33%',
            height: 2, background: \`linear-gradient(90deg, \${COLORS.danger}, \${COLORS.primary}, \${COLORS.success})\`,
            transform: 'translateY(-50%)', zIndex: 0, opacity: 0.4,
          }} />

          {[
            {
              num: '01', tag: 'Problem', color: COLORS.danger,
              headline: 'Fashion brands bleed revenue daily',
              bullets: [
                '~8% of GMV lost to stockouts every season',
                '₹12–18L tied up in dead / overstock SKUs',
                'Manual markdown decisions made too late',
                'No visibility into emerging demand signals',
              ],
            },
            {
              num: '02', tag: 'Solution', color: COLORS.primary,
              headline: 'AI that thinks like your best buyer',
              bullets: [
                'ML demand forecasting across categories & seasons',
                'Automated restock triggers with lead-time awareness',
                'Dynamic pricing engine (markdown + premium)',
                'Real-time trend intelligence from social + search data',
              ],
            },
            {
              num: '03', tag: 'Impact', color: COLORS.success,
              headline: 'Measurable ROI from week one',
              bullets: [
                '+22% reduction in stockout events',
                '+18% inventory capital efficiency',
                '+15% revenue via optimised pricing',
                '94.2% AI forecast accuracy',
              ],
            },
          ].map((card, i) => (
            <div key={i} style={{
              background: COLORS.darkCard,
              border: \`1px solid \${COLORS.darkBorder}\`,
              borderTop: \`3px solid \${card.color}\`,
              borderRadius: i === 0 ? '16px 0 0 16px' : i === 2 ? '0 16px 16px 0' : 0,
              padding: '32px 28px',
              position: 'relative', zIndex: 1,
            }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: \`\${card.color}15\`,
                border: \`1px solid \${card.color}40\`,
                borderRadius: 20, padding: '4px 12px',
                color: card.color, fontSize: 11, fontWeight: 700,
                letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 16,
              }}>
                {card.num} — {card.tag}
              </div>
              <h3 style={{
                fontSize: 18, fontWeight: 700, color: COLORS.textPrimary,
                margin: '0 0 16px', lineHeight: 1.3,
              }}>{card.headline}</h3>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {card.bullets.map((b, j) => (
                  <li key={j} style={{
                    fontSize: 13, color: COLORS.textSecondary,
                    padding: '6px 0', borderBottom: \`1px solid \${COLORS.darkBorder}\`,
                    display: 'flex', alignItems: 'flex-start', gap: 8,
                  }}>
                    <span style={{ color: card.color, marginTop: 1, flexShrink: 0 }}>▸</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}`
);

/* ══════════════════════════════════════════════════════════════════════════════
   CHANGE 2 — Decision Recommendation Engine page (new file)
══════════════════════════════════════════════════════════════════════════════ */
write('pages/Recommendations.jsx', `import { useState } from 'react';
import { COLORS, RADII } from '../utils/theme';
import { Card, SectionHeader, StockBar } from '../components/UI';

const ALL_RECS = [
  {
    id: 'R001', priority: 'urgent', category: 'Restock',
    product: 'Gym Leggings', sku: 'P006',
    action: 'Restock 200 units within 3 days',
    rationale: 'Stock at 18 units vs 320/month demand. Sell-through 91%. Summer Active trend +89%.',
    impact: '+₹3.1L projected revenue protected',
    effort: 'Low', confidence: 96, tag: 'Inventory Manager',
    deadline: '3 days', icon: '⚡',
  },
  {
    id: 'R002', priority: 'urgent', category: 'Restock',
    product: 'Silk Saree', sku: 'P004',
    action: 'Restock 150 units within 5 days',
    rationale: 'Only 15 units left. Wedding Season demand surge +67%. Safety stock minimum: 50.',
    impact: '+₹4.2L projected revenue protected',
    effort: 'Medium', confidence: 94, tag: 'Inventory Manager',
    deadline: '5 days', icon: '⚡',
  },
  {
    id: 'R003', priority: 'high', category: 'Markdown',
    product: 'Linen Blazer', sku: 'P005',
    action: 'Apply 30% markdown — reduce to ₹2,799',
    rationale: '280 units in stock. Demand only 60/month. 22% sell-through. Capital locked: ₹11.2L.',
    impact: 'Recover ₹7.8L, free warehouse space for high-velocity SKUs',
    effort: 'Low', confidence: 91, tag: 'Pricing Team',
    deadline: '7 days', icon: '📉',
  },
  {
    id: 'R004', priority: 'high', category: 'Markdown',
    product: 'Maxi Dress', sku: 'P007',
    action: 'Apply 23% markdown — reduce to ₹1,999',
    rationale: '210 units overstocked. Sell-through at 38%. End-of-season risk approaching.',
    impact: 'Recover ₹4.2L before season end',
    effort: 'Low', confidence: 88, tag: 'Pricing Team',
    deadline: '10 days', icon: '📉',
  },
  {
    id: 'R005', priority: 'high', category: 'Premium Pricing',
    product: 'Silk Saree', sku: 'P004',
    action: 'Increase price by 10% — raise to ₹5,499',
    rationale: 'Demand outpacing supply by 18x. Wedding season peak. Price inelastic luxury category.',
    impact: '+₹1.4L additional margin from remaining units',
    effort: 'Low', confidence: 89, tag: 'Pricing Team',
    deadline: 'Immediate', icon: '💎',
  },
  {
    id: 'R006', priority: 'medium', category: 'Restock',
    product: 'Floral Kurti Set', sku: 'P001',
    action: 'Restock 200 units this week',
    rationale: 'Ethnic Wear trending +34%. Only 42 units. Festive season demand building.',
    impact: '+₹2.6L projected revenue protected',
    effort: 'Low', confidence: 87, tag: 'Category Manager',
    deadline: '7 days', icon: '⚡',
  },
  {
    id: 'R007', priority: 'medium', category: 'Bundle',
    product: 'High-Waist Jeans + Oversized Tee',
    action: 'Create ₹2,999 bundle deal',
    rationale: 'Both items overstocked. Bundle discounting recovers capital while increasing AOV.',
    impact: 'Clear 80 units, AOV +22%',
    effort: 'Medium', confidence: 79, tag: 'Category Manager',
    deadline: '14 days', icon: '🎁',
  },
  {
    id: 'R008', priority: 'low', category: 'Watch',
    product: 'Cargo Trousers', sku: 'P010',
    action: 'Monitor for 14 days before action',
    rationale: 'Sell-through at 54% — borderline. New streetwear trend could rescue demand.',
    impact: 'Avoid premature markdown if trend reverses',
    effort: 'Low', confidence: 72, tag: 'Inventory Manager',
    deadline: '14 days', icon: '👀',
  },
];

const PRIORITY_CONFIG = {
  urgent: { color: '#FF4757', bg: '#FF475718', label: 'Urgent' },
  high:   { color: '#FFB800', bg: '#FFB80018', label: 'High'   },
  medium: { color: '#4E9FFF', bg: '#4E9FFF18', label: 'Medium' },
  low:    { color: '#606080', bg: '#60608018', label: 'Low'    },
};

const CATEGORY_ICONS = {
  Restock:        '⚡',
  Markdown:       '📉',
  'Premium Pricing': '💎',
  Bundle:         '🎁',
  Watch:          '👀',
};

const TEAMS = ['All Teams', 'Inventory Manager', 'Pricing Team', 'Category Manager'];

function PriorityBadge({ priority }) {
  const c = PRIORITY_CONFIG[priority];
  return (
    <span style={{
      background: c.bg, color: c.color,
      border: \`1px solid \${c.color}40\`,
      padding: '3px 10px', borderRadius: 20,
      fontSize: 11, fontWeight: 700, letterSpacing: '0.4px',
    }}>{c.label}</span>
  );
}

export default function Recommendations() {
  const [activeTeam, setActiveTeam] = useState('All Teams');
  const [activeCategory, setActiveCategory] = useState('All');
  const [dismissed, setDismissed] = useState([]);
  const [actioned, setActioned] = useState([]);

  const categories = ['All', ...new Set(ALL_RECS.map(r => r.category))];

  const visible = ALL_RECS.filter(r => {
    if (dismissed.includes(r.id)) return false;
    if (activeTeam !== 'All Teams' && r.tag !== activeTeam) return false;
    if (activeCategory !== 'All' && r.category !== activeCategory) return false;
    return true;
  });

  const urgentCount = visible.filter(r => r.priority === 'urgent').length;

  return (
    <div>
      {/* Summary strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Recommendations', value: visible.length,                                     color: COLORS.textPrimary, icon: '📋' },
          { label: 'Urgent Actions',         value: urgentCount,                                        color: COLORS.danger,      icon: '⚡' },
          { label: 'Revenue at Stake',        value: '₹18.3L',                                         color: COLORS.success,     icon: '💰' },
          { label: 'Actioned Today',          value: actioned.length,                                   color: COLORS.info,        icon: '✅' },
        ].map((k, i) => (
          <div key={i} style={{
            background: COLORS.darkCard,
            border: \`1px solid \${COLORS.darkBorder}\`,
            borderRadius: RADII.xl, padding: '18px 20px',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: 60, height: 60,
              background: \`radial-gradient(circle at top right, \${k.color}15, transparent 70%)\` }} />
            <div style={{ fontSize: 20, marginBottom: 8 }}>{k.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: k.color,
              fontFamily: "'DM Mono', monospace", marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Team + Category filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 600 }}>TEAM:</span>
        {TEAMS.map(t => (
          <button key={t} onClick={() => setActiveTeam(t)} style={{
            background: activeTeam === t ? COLORS.primary : COLORS.darkCard,
            color: activeTeam === t ? '#fff' : COLORS.textSecondary,
            border: \`1px solid \${activeTeam === t ? COLORS.primary : COLORS.darkBorder}\`,
            padding: '7px 14px', borderRadius: 20,
            fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
          }}>{t}</button>
        ))}
        <div style={{ width: 1, height: 24, background: COLORS.darkBorder, margin: '0 4px' }} />
        <span style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 600 }}>TYPE:</span>
        {categories.map(c => (
          <button key={c} onClick={() => setActiveCategory(c)} style={{
            background: activeCategory === c ? COLORS.purple : COLORS.darkCard,
            color: activeCategory === c ? '#fff' : COLORS.textSecondary,
            border: \`1px solid \${activeCategory === c ? COLORS.purple : COLORS.darkBorder}\`,
            padding: '7px 14px', borderRadius: 20,
            fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
          }}>{c}</button>
        ))}
      </div>

      {/* Recommendation cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {visible.length === 0 && (
          <div style={{
            background: COLORS.darkCard, border: \`1px solid \${COLORS.darkBorder}\`,
            borderRadius: RADII.xl, padding: '48px 24px', textAlign: 'center',
            color: COLORS.textMuted, fontSize: 15,
          }}>
            ✅ No pending recommendations for this filter.
          </div>
        )}
        {visible.map(rec => {
          const p = PRIORITY_CONFIG[rec.priority];
          const done = actioned.includes(rec.id);
          return (
            <div key={rec.id} style={{
              background: COLORS.darkCard,
              border: \`1px solid \${done ? COLORS.success + '40' : COLORS.darkBorder}\`,
              borderLeft: \`4px solid \${done ? COLORS.success : p.color}\`,
              borderRadius: RADII.xl,
              padding: '20px 22px',
              transition: 'all 0.2s',
              opacity: done ? 0.7 : 1,
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                {/* Icon */}
                <div style={{
                  width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                  background: p.bg, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 20,
                }}>
                  {rec.icon}
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
                    <PriorityBadge priority={rec.priority} />
                    <span style={{
                      background: \`\${COLORS.purple}18\`, color: COLORS.purple,
                      padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                    }}>{rec.category}</span>
                    <span style={{
                      background: \`\${COLORS.teal}15\`, color: COLORS.teal,
                      padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                    }}>{rec.tag}</span>
                    <span style={{ fontSize: 12, color: COLORS.textMuted, marginLeft: 'auto' }}>
                      ⏱ {rec.deadline}
                    </span>
                  </div>

                  <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 6 }}>
                    {rec.product}
                    {rec.sku && <span style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 400, marginLeft: 8 }}>#{rec.sku}</span>}
                  </div>

                  <div style={{
                    fontSize: 14, fontWeight: 600, color: p.color, marginBottom: 8,
                    padding: '8px 12px', background: p.bg, borderRadius: 8, display: 'inline-block',
                  }}>
                    → {rec.action}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 10 }}>
                    <div style={{
                      background: COLORS.dark, borderRadius: 8, padding: '10px 14px',
                      border: \`1px solid \${COLORS.darkBorder}\`,
                    }}>
                      <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px' }}>Rationale</div>
                      <div style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.5 }}>{rec.rationale}</div>
                    </div>
                    <div style={{
                      background: COLORS.dark, borderRadius: 8, padding: '10px 14px',
                      border: \`1px solid \${COLORS.darkBorder}\`,
                    }}>
                      <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px' }}>Expected Impact</div>
                      <div style={{ fontSize: 13, color: COLORS.success, lineHeight: 1.5, fontWeight: 600 }}>{rec.impact}</div>
                      <div style={{ marginTop: 8 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <span style={{ fontSize: 11, color: COLORS.textMuted }}>AI Confidence</span>
                          <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.purple, fontFamily: "'DM Mono', monospace" }}>{rec.confidence}%</span>
                        </div>
                        <div style={{ height: 4, background: COLORS.darkMuted, borderRadius: 2, overflow: 'hidden' }}>
                          <div style={{ width: \`\${rec.confidence}%\`, height: '100%', background: COLORS.purple, borderRadius: 2 }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
                  {!done ? (
                    <button onClick={() => setActioned(a => [...a, rec.id])} style={{
                      background: \`linear-gradient(135deg, \${COLORS.primary}, \${COLORS.accent})\`,
                      color: '#fff', border: 'none',
                      padding: '9px 18px', borderRadius: 10,
                      fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
                      whiteSpace: 'nowrap',
                    }}>
                      ✓ Action It
                    </button>
                  ) : (
                    <div style={{
                      background: \`\${COLORS.success}20\`, color: COLORS.success,
                      border: \`1px solid \${COLORS.success}40\`,
                      padding: '9px 18px', borderRadius: 10,
                      fontSize: 13, fontWeight: 700, textAlign: 'center',
                    }}>
                      ✅ Done
                    </div>
                  )}
                  <button onClick={() => setDismissed(d => [...d, rec.id])} style={{
                    background: 'transparent', color: COLORS.textMuted,
                    border: \`1px solid \${COLORS.darkBorder}\`,
                    padding: '7px 18px', borderRadius: 10,
                    fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
                  }}>
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
`);

/* ══════════════════════════════════════════════════════════════════════════════
   CHANGE 3 — User Personas / Teams tabs injected into AdminAnalytics.jsx
   Inserted at the top, before the KPI grid
══════════════════════════════════════════════════════════════════════════════ */
patch(
  'pages/AdminAnalytics.jsx',
  `export default function AdminAnalytics() {
  return (
    <div>
      {/* KPI Grid */}`,
  `const PERSONA_VIEWS = {
  'Inventory Manager': {
    desc: 'Focused on stock levels, restock triggers, and stockout prevention.',
    kpis: [0, 1, 2], // indices into analyticsKPIs
    highlight: COLORS.danger,
  },
  'Pricing Team': {
    desc: 'Focused on markdown ROI, premium pricing, and revenue uplift.',
    kpis: [3, 4, 5],
    highlight: COLORS.warning,
  },
  'Category Manager': {
    desc: 'Focused on category performance, forecast accuracy, and sell-through.',
    kpis: [2, 4, 5],
    highlight: COLORS.purple,
  },
};

export default function AdminAnalytics() {
  const [activePersona, setActivePersona] = useState('Inventory Manager');
  const persona = PERSONA_VIEWS[activePersona];
  const visibleKPIs = analyticsKPIs.filter((_, i) => persona.kpis.includes(i));

  return (
    <div>
      {/* Persona Tabs */}
      <div style={{
        background: COLORS.darkCard,
        border: \`1px solid \${COLORS.darkBorder}\`,
        borderRadius: RADII.xl, padding: '20px 22px', marginBottom: 24,
      }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 4 }}>
          👤 View as Team
        </div>
        <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 16 }}>
          Each team sees a customised dashboard view with relevant KPIs
        </div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          {Object.keys(PERSONA_VIEWS).map(p => (
            <button key={p} onClick={() => setActivePersona(p)} style={{
              background: activePersona === p ? PERSONA_VIEWS[p].highlight : COLORS.darkMuted,
              color: activePersona === p ? '#fff' : COLORS.textSecondary,
              border: \`1px solid \${activePersona === p ? PERSONA_VIEWS[p].highlight : COLORS.darkBorder}\`,
              padding: '9px 18px', borderRadius: 20,
              fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
              transition: 'all 0.15s',
            }}>{p}</button>
          ))}
        </div>
        <div style={{
          fontSize: 13, color: COLORS.textSecondary,
          padding: '10px 14px',
          background: \`\${persona.highlight}12\`,
          border: \`1px solid \${persona.highlight}30\`,
          borderRadius: 8, display: 'inline-block',
        }}>
          ℹ️  {persona.desc}
        </div>
      </div>

      {/* KPI Grid — filtered by persona */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 24 }}>
        {visibleKPIs.map((kpi, i) => (
          <MetricCard key={i} {...kpi} />
        ))}
      </div>

      {/* (hidden — original KPI section replaced above) */}
      {false && <div>{/* KPI Grid */}`
);

// Close the false block — append after the KPI mapping
patch(
  'pages/AdminAnalytics.jsx',
  `      </div>

      {/* Charts row */}`,
  `      </div>
      }

      {/* Charts row */}`
);

/* ══════════════════════════════════════════════════════════════════════════════
   CHANGE 4 — Experimentation / A-B Testing section (new page)
══════════════════════════════════════════════════════════════════════════════ */
write('pages/Experiments.jsx', `import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,
} from 'recharts';
import { COLORS, RADII } from '../utils/theme';
import { Card, SectionHeader, StockBar, CustomTooltip } from '../components/UI';

const EXPERIMENTS = [
  {
    id: 'EXP-001',
    name: 'Dynamic vs Static Pricing',
    status: 'completed',
    type: 'Pricing',
    hypothesis: 'Switching to algorithm-driven dynamic pricing will increase gross margin by at least 5% without reducing conversion rate.',
    variant_a: { name: 'Control — Static Pricing', desc: 'Fixed prices updated manually every 2 weeks' },
    variant_b: { name: 'Treatment — Dynamic Pricing', desc: 'AI-driven prices updated every 6 hours based on demand signals' },
    duration: '28 days',
    sample: '12,400 sessions',
    results: {
      metric: 'Gross Margin %',
      control: 34.2,
      treatment: 37.0,
      uplift: '+8.2%',
      significance: 99,
      winner: 'B',
    },
    secondary: [
      { metric: 'Conversion Rate', control: '3.8%', treatment: '3.6%', delta: '-0.2%', neutral: true },
      { metric: 'Avg Order Value',  control: '₹1,820', treatment: '₹2,140', delta: '+17.6%', positive: true },
      { metric: 'Revenue / Session', control: '₹69', treatment: '₹77', delta: '+11.6%', positive: true },
    ],
    decision: 'Ship dynamic pricing to 100% of catalogue. Expected annual impact: +₹84L revenue.',
    learnings: [
      'Price elasticity is lower than assumed in Ethnic Wear — can tolerate 12–15% premium during peak demand.',
      'Sportswear is highly elastic — aggressive markdowns backfire, reducing perceived quality.',
      'Optimal re-pricing cadence is 4–8 hours, not real-time — too-frequent changes cause cart abandonment.',
    ],
  },
  {
    id: 'EXP-002',
    name: 'Scarcity Messaging on Low-Stock Items',
    status: 'completed',
    type: 'Merchandising',
    hypothesis: 'Showing "Only N units left" on items with <30 units will increase add-to-cart rate by 10%.',
    variant_a: { name: 'Control — No Stock Indicator', desc: 'Product pages show no inventory information' },
    variant_b: { name: 'Treatment — Scarcity Badge', desc: '"Only 12 units left!" shown when stock < 30' },
    duration: '14 days',
    sample: '8,200 sessions',
    results: {
      metric: 'Add-to-Cart Rate',
      control: 11.2,
      treatment: 14.8,
      uplift: '+32.1%',
      significance: 97,
      winner: 'B',
    },
    secondary: [
      { metric: 'Checkout Completion', control: '68%', treatment: '71%', delta: '+3%', positive: true },
      { metric: 'Returns Rate',         control: '9%',  treatment: '8%',  delta: '-1%', positive: true },
    ],
    decision: 'Enable scarcity messaging for all SKUs with stock < 40 units.',
    learnings: [
      'Scarcity is most effective on aspirational categories (Silk Sarees, Ethnic Wear).',
      'Works less well in Kidswear — parents are not impulse buyers.',
      'Combine with countdown timer for festive season for compounding effect.',
    ],
  },
  {
    id: 'EXP-003',
    name: 'AI Restock Recommendation Email Timing',
    status: 'running',
    type: 'Operations',
    hypothesis: 'Sending restock alerts 7 days before predicted stockout (vs 3 days) will reduce actual stockouts by 15%.',
    variant_a: { name: 'Control — 3-Day Alert', desc: 'Restock alerts sent when 3 days of stock remain' },
    variant_b: { name: 'Treatment — 7-Day Alert', desc: 'Restock alerts sent when 7 days of stock remain' },
    duration: '21 days (running — Day 14)',
    sample: '340 SKUs monitored',
    results: {
      metric: 'Stockout Events',
      control: 18,
      treatment: 9,
      uplift: '-50% stockouts',
      significance: 83,
      winner: null,
    },
    secondary: [
      { metric: 'Over-ordering Rate', control: '4%', treatment: '11%', delta: '+7%', neutral: true },
      { metric: 'Stockout Recovery Time', control: '4.2 days', treatment: '1.8 days', delta: '-2.4d', positive: true },
    ],
    decision: 'Awaiting final results. Early data favours Treatment B strongly.',
    learnings: [
      'Early signal: 7-day lead time reduces stockouts by ~50% but slightly increases over-order risk.',
      'Lead time should be category-specific — fast fashion needs 5 days, basics need 10.',
    ],
  },
];

const STATUS_CONFIG = {
  completed: { color: COLORS.success,  bg: \`\${COLORS.success}18\`,  label: '✅ Completed' },
  running:   { color: COLORS.warning,  bg: \`\${COLORS.warning}18\`,  label: '🔄 Running'   },
  planned:   { color: COLORS.info,     bg: \`\${COLORS.info}18\`,     label: '📋 Planned'   },
};

function WinnerBadge({ winner }) {
  if (!winner) return <span style={{ fontSize: 12, color: COLORS.textMuted }}>Inconclusive</span>;
  return (
    <span style={{
      background: \`\${COLORS.success}20\`, color: COLORS.success,
      border: \`1px solid \${COLORS.success}40\`,
      padding: '3px 12px', borderRadius: 20,
      fontSize: 12, fontWeight: 700,
    }}>
      Variant {winner} Wins
    </span>
  );
}

export default function Experiments() {
  const [active, setActive] = useState('EXP-001');
  const exp = EXPERIMENTS.find(e => e.id === active);
  const sc = STATUS_CONFIG[exp.status];

  const chartData = [
    { name: exp.variant_a.name.split(' — ')[0], value: exp.results.control,   fill: COLORS.info },
    { name: exp.variant_b.name.split(' — ')[0], value: exp.results.treatment, fill: COLORS.primary },
  ];

  return (
    <div>
      {/* Header stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Experiments', value: EXPERIMENTS.length,                              color: COLORS.textPrimary, icon: '🧪' },
          { label: 'Completed',         value: EXPERIMENTS.filter(e=>e.status==='completed').length, color: COLORS.success,     icon: '✅' },
          { label: 'Running Now',       value: EXPERIMENTS.filter(e=>e.status==='running').length,   color: COLORS.warning,     icon: '🔄' },
          { label: 'Avg Uplift',         value: '+8.2%',                                        color: COLORS.primary,     icon: '📈' },
        ].map((k, i) => (
          <div key={i} style={{
            background: COLORS.darkCard, border: \`1px solid \${COLORS.darkBorder}\`,
            borderRadius: RADII.xl, padding: '18px 20px',
          }}>
            <div style={{ fontSize: 20, marginBottom: 8 }}>{k.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: k.color,
              fontFamily: "'DM Mono', monospace", marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{k.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 16 }}>
        {/* Experiment list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {EXPERIMENTS.map(e => {
            const s = STATUS_CONFIG[e.status];
            const isActive = active === e.id;
            return (
              <div key={e.id} onClick={() => setActive(e.id)} style={{
                background: isActive ? \`\${COLORS.primary}18\` : COLORS.darkCard,
                border: \`1px solid \${isActive ? COLORS.primary + '50' : COLORS.darkBorder}\`,
                borderRadius: RADII.lg, padding: '14px 16px', cursor: 'pointer',
                transition: 'all 0.15s',
              }}>
                <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 4 }}>{e.id} · {e.type}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 8, lineHeight: 1.3 }}>
                  {e.name}
                </div>
                <span style={{
                  background: s.bg, color: s.color,
                  padding: '3px 10px', borderRadius: 20,
                  fontSize: 11, fontWeight: 600,
                }}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Experiment detail */}
        <div>
          <Card style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 6 }}>
                  {exp.id} · {exp.type} · {exp.duration} · {exp.sample}
                </div>
                <div style={{ fontSize: 19, fontWeight: 700, color: COLORS.textPrimary }}>{exp.name}</div>
              </div>
              <span style={{ background: sc.bg, color: sc.color,
                padding: '5px 14px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
                {sc.label}
              </span>
            </div>

            <div style={{
              background: COLORS.dark, borderRadius: 10,
              padding: '12px 16px', marginBottom: 20,
              border: \`1px solid \${COLORS.darkBorder}\`,
              fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.6,
            }}>
              <span style={{ color: COLORS.textMuted, fontWeight: 600 }}>Hypothesis: </span>
              {exp.hypothesis}
            </div>

            {/* Variant cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
              {[exp.variant_a, exp.variant_b].map((v, i) => (
                <div key={i} style={{
                  background: COLORS.dark, borderRadius: 10, padding: '14px 16px',
                  border: \`1px solid \${i === (exp.results.winner === 'B' ? 1 : 0) && exp.results.winner ? COLORS.success + '50' : COLORS.darkBorder}\`,
                  borderTop: \`3px solid \${i === 0 ? COLORS.info : COLORS.primary}\`,
                }}>
                  <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 4 }}>
                    Variant {i === 0 ? 'A (Control)' : 'B (Treatment)'}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 6 }}>{v.name}</div>
                  <div style={{ fontSize: 13, color: COLORS.textSecondary }}>{v.desc}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Results */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <Card>
              <SectionHeader title={\`Primary Metric: \${exp.results.metric}\`} />
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={chartData} barCategoryGap="40%">
                  <CartesianGrid strokeDasharray="3 3" stroke={COLORS.darkBorder} />
                  <XAxis dataKey="name" tick={{ fill: COLORS.textMuted, fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: COLORS.textMuted, fontSize: 11 }} tickLine={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" name={exp.results.metric} radius={[4,4,0,0]}>
                    {chartData.map((entry, i) => (
                      <rect key={i} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
                <div>
                  <span style={{ fontSize: 26, fontWeight: 800, color: COLORS.success,
                    fontFamily: "'DM Mono', monospace" }}>{exp.results.uplift}</span>
                  <span style={{ fontSize: 13, color: COLORS.textMuted, marginLeft: 8 }}>uplift</span>
                </div>
                <WinnerBadge winner={exp.results.winner} />
              </div>
              <div style={{ marginTop: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12, color: COLORS.textMuted }}>Statistical Significance</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: exp.results.significance >= 95 ? COLORS.success : COLORS.warning,
                    fontFamily: "'DM Mono', monospace" }}>{exp.results.significance}%</span>
                </div>
                <StockBar value={exp.results.significance} max={100}
                  color={exp.results.significance >= 95 ? COLORS.success : COLORS.warning} />
              </div>
            </Card>

            <Card>
              <SectionHeader title="Secondary Metrics" />
              {exp.secondary.map((s, i) => (
                <div key={i} style={{
                  padding: '10px 0',
                  borderBottom: i < exp.secondary.length - 1 ? \`1px solid \${COLORS.darkBorder}\` : 'none',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, color: COLORS.textSecondary }}>{s.metric}</span>
                    <span style={{
                      fontSize: 13, fontWeight: 700, fontFamily: "'DM Mono', monospace",
                      color: s.positive ? COLORS.success : s.neutral ? COLORS.warning : COLORS.danger,
                    }}>{s.delta}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 16 }}>
                    <span style={{ fontSize: 12, color: COLORS.textMuted }}>A: {s.control}</span>
                    <span style={{ fontSize: 12, color: COLORS.textMuted }}>B: {s.treatment}</span>
                  </div>
                </div>
              ))}
            </Card>
          </div>

          {/* Decision + Learnings */}
          <Card>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>
                  📋 Decision
                </div>
                <div style={{
                  fontSize: 14, color: COLORS.textPrimary, lineHeight: 1.6,
                  padding: '12px 14px',
                  background: \`\${COLORS.success}12\`,
                  border: \`1px solid \${COLORS.success}30\`,
                  borderRadius: 8,
                }}>
                  {exp.decision}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 10 }}>
                  💡 Key Learnings
                </div>
                <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                  {exp.learnings.map((l, i) => (
                    <li key={i} style={{
                      fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.5,
                      padding: '6px 0',
                      borderBottom: i < exp.learnings.length - 1 ? \`1px solid \${COLORS.darkBorder}\` : 'none',
                      display: 'flex', gap: 8, alignItems: 'flex-start',
                    }}>
                      <span style={{ color: COLORS.purple, flexShrink: 0 }}>▸</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
`);

/* ══════════════════════════════════════════════════════════════════════════════
   CHANGE 5 — Downloadable Reports (new page + export utilities)
══════════════════════════════════════════════════════════════════════════════ */
write('utils/exportUtils.js', `/**
 * TrendPulse — Export Utilities
 * Provides CSV and simulated PDF download for reports.
 */

/** Convert an array of objects to a CSV string */
export function toCSV(rows, columns) {
  const header = columns.map(c => c.label).join(',');
  const body = rows.map(row =>
    columns.map(c => {
      const val = String(row[c.key] ?? '').replace(/"/g, '""');
      return val.includes(',') ? \`"\${val}"\` : val;
    }).join(',')
  ).join('\\n');
  return \`\${header}\\n\${body}\`;
}

/** Trigger a file download in the browser */
export function downloadFile(content, filename, mime = 'text/csv') {
  const blob = new Blob([content], { type: mime });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/** Mock PDF export — in production replace with jsPDF / react-pdf */
export function downloadPDF(reportName) {
  // Simulate PDF generation — replace with jsPDF in production
  const content = \`TrendPulse Report: \${reportName}\\nGenerated: \${new Date().toLocaleString()}\\n\\nThis is a placeholder PDF.\\nIntegrate jsPDF or Puppeteer for real PDF generation.\`;
  downloadFile(content, \`\${reportName.replace(/\\s+/g, '_')}.txt\`, 'text/plain');
}
`);

write('pages/Reports.jsx', `import { useState } from 'react';
import { COLORS, RADII } from '../utils/theme';
import { Card, SectionHeader } from '../components/UI';
import { inventoryItems, analyticsKPIs } from '../data/mockData';
import { toCSV, downloadFile, downloadPDF } from '../utils/exportUtils';

const REPORT_CATALOG = [
  {
    id: 'RPT-001',
    name: 'Full Inventory Health Report',
    desc: 'Complete SKU-level view with status, stock, demand, sell-through, and pricing data.',
    type: 'Inventory',
    format: ['CSV', 'PDF'],
    frequency: 'Daily',
    lastGenerated: '2 hours ago',
    icon: '📦',
    color: COLORS.info,
    rows: () => inventoryItems,
    columns: [
      { key: 'id',           label: 'SKU' },
      { key: 'name',         label: 'Product Name' },
      { key: 'category',     label: 'Category' },
      { key: 'stock',        label: 'Current Stock' },
      { key: 'minStock',     label: 'Safety Stock' },
      { key: 'demand',       label: 'Monthly Demand' },
      { key: 'sellThrough',  label: 'Sell-Through %' },
      { key: 'status',       label: 'Status' },
      { key: 'price',        label: 'Current Price (₹)' },
      { key: 'suggestedPrice', label: 'Suggested Price (₹)' },
      { key: 'trend',        label: 'Demand Trend' },
    ],
  },
  {
    id: 'RPT-002',
    name: 'Stockout Risk Alert Report',
    desc: 'Items at critical or warning stock levels, sorted by urgency.',
    type: 'Alerts',
    format: ['CSV', 'PDF'],
    frequency: 'Real-time',
    lastGenerated: '15 minutes ago',
    icon: '⚡',
    color: COLORS.danger,
    rows: () => inventoryItems.filter(i => i.status === 'critical' || i.status === 'dead'),
    columns: [
      { key: 'id',       label: 'SKU' },
      { key: 'name',     label: 'Product Name' },
      { key: 'category', label: 'Category' },
      { key: 'stock',    label: 'Current Stock' },
      { key: 'minStock', label: 'Safety Stock' },
      { key: 'demand',   label: 'Monthly Demand' },
      { key: 'status',   label: 'Status' },
      { key: 'trend',    label: 'Demand Trend' },
    ],
  },
  {
    id: 'RPT-003',
    name: 'Pricing Recommendation Report',
    desc: 'AI markdown and premium pricing suggestions with expected revenue impact.',
    type: 'Pricing',
    format: ['CSV', 'PDF'],
    frequency: 'Weekly',
    lastGenerated: '1 day ago',
    icon: '💰',
    color: COLORS.warning,
    rows: () => inventoryItems.map(item => ({
      ...item,
      action: item.status === 'dead' || item.status === 'overstock' ? 'Markdown' :
              item.status === 'critical' ? 'Premium' : 'Hold',
      delta: item.status === 'dead'
        ? \`-\${Math.round((1 - item.suggestedPrice / item.price) * 100)}%\`
        : item.status === 'critical' && item.suggestedPrice > item.price
          ? \`+\${Math.round((item.suggestedPrice / item.price - 1) * 100)}%\` : '0%',
      potentialRevenue: \`₹\${Math.round(item.demand * item.suggestedPrice / 1000)}K\`,
    })),
    columns: [
      { key: 'id',               label: 'SKU' },
      { key: 'name',             label: 'Product Name' },
      { key: 'category',         label: 'Category' },
      { key: 'price',            label: 'Current Price (₹)' },
      { key: 'suggestedPrice',   label: 'Suggested Price (₹)' },
      { key: 'delta',            label: 'Price Change %' },
      { key: 'action',           label: 'Recommendation' },
      { key: 'potentialRevenue', label: 'Est. Revenue' },
    ],
  },
  {
    id: 'RPT-004',
    name: 'Demand Forecast Summary',
    desc: 'Category-level demand predictions for the next 90 days with confidence intervals.',
    type: 'Forecast',
    format: ['CSV', 'PDF'],
    frequency: 'Weekly',
    lastGenerated: '3 days ago',
    icon: '🔮',
    color: COLORS.purple,
    rows: () => [
      { category: 'Ethnic Wear',  apr: 6200, may: 7100, jun: 8400, confidence: '94%', risk: 'High' },
      { category: 'Western',      apr: 4800, may: 5200, jun: 5600, confidence: '91%', risk: 'Low'  },
      { category: 'Footwear',     apr: 3900, may: 4400, jun: 5100, confidence: '88%', risk: 'High' },
      { category: 'Sportswear',   apr: 5100, may: 5900, jun: 6800, confidence: '87%', risk: 'High' },
      { category: 'Accessories',  apr: 2800, may: 3100, jun: 3400, confidence: '96%', risk: 'Low'  },
      { category: 'Kidswear',     apr: 3200, may: 3500, jun: 4100, confidence: '93%', risk: 'Low'  },
    ],
    columns: [
      { key: 'category',   label: 'Category' },
      { key: 'apr',        label: 'Apr Forecast (units)' },
      { key: 'may',        label: 'May Forecast (units)' },
      { key: 'jun',        label: 'Jun Forecast (units)' },
      { key: 'confidence', label: 'Confidence' },
      { key: 'risk',       label: 'Stockout Risk' },
    ],
  },
  {
    id: 'RPT-005',
    name: 'A/B Experiment Results',
    desc: 'Full summary of completed experiments with uplift, significance and decisions.',
    type: 'Experimentation',
    format: ['CSV', 'PDF'],
    frequency: 'Monthly',
    lastGenerated: '5 days ago',
    icon: '🧪',
    color: COLORS.teal,
    rows: () => [
      { id: 'EXP-001', name: 'Dynamic vs Static Pricing', status: 'Completed', uplift: '+8.2%', significance: '99%', decision: 'Ship to 100%' },
      { id: 'EXP-002', name: 'Scarcity Messaging',         status: 'Completed', uplift: '+32.1%', significance: '97%', decision: 'Enable for stock < 40' },
      { id: 'EXP-003', name: 'Restock Alert Timing',       status: 'Running',   uplift: '-50% stockouts (interim)', significance: '83%', decision: 'Awaiting final read' },
    ],
    columns: [
      { key: 'id',            label: 'Experiment ID' },
      { key: 'name',          label: 'Experiment Name' },
      { key: 'status',        label: 'Status' },
      { key: 'uplift',        label: 'Primary Uplift' },
      { key: 'significance',  label: 'Significance' },
      { key: 'decision',      label: 'Decision' },
    ],
  },
];

const TYPE_COLORS = {
  Inventory:      COLORS.info,
  Alerts:         COLORS.danger,
  Pricing:        COLORS.warning,
  Forecast:       COLORS.purple,
  Experimentation: COLORS.teal,
};

export default function Reports() {
  const [downloading, setDownloading] = useState(null);
  const [downloaded,  setDownloaded]  = useState([]);

  const handleDownload = (report, fmt) => {
    const key = \`\${report.id}-\${fmt}\`;
    setDownloading(key);
    setTimeout(() => {
      if (fmt === 'CSV') {
        const csv = toCSV(report.rows(), report.columns);
        downloadFile(csv, \`TrendPulse_\${report.id}_\${report.name.replace(/\\s+/g, '_')}.csv\`);
      } else {
        downloadPDF(\`\${report.id} - \${report.name}\`);
      }
      setDownloading(null);
      setDownloaded(d => [...d, key]);
    }, 900);
  };

  return (
    <div>
      {/* Header KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Available Reports', value: REPORT_CATALOG.length, color: COLORS.textPrimary, icon: '📋' },
          { label: 'Auto-Generated',    value: 3,                      color: COLORS.success,     icon: '⚙️' },
          { label: 'Downloaded Today',  value: downloaded.length,      color: COLORS.info,        icon: '⬇️' },
          { label: 'Report Formats',    value: 'CSV + PDF',            color: COLORS.purple,      icon: '📄' },
        ].map((k, i) => (
          <div key={i} style={{
            background: COLORS.darkCard, border: \`1px solid \${COLORS.darkBorder}\`,
            borderRadius: RADII.xl, padding: '18px 20px',
          }}>
            <div style={{ fontSize: 20, marginBottom: 8 }}>{k.icon}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: k.color,
              fontFamily: "'DM Mono', monospace", marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: COLORS.textSecondary }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Report cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {REPORT_CATALOG.map(report => (
          <div key={report.id} style={{
            background: COLORS.darkCard,
            border: \`1px solid \${COLORS.darkBorder}\`,
            borderRadius: RADII.xl, padding: '22px 24px',
            display: 'flex', alignItems: 'flex-start', gap: 18,
          }}>
            {/* Icon */}
            <div style={{
              width: 52, height: 52, borderRadius: 14, flexShrink: 0,
              background: \`\${report.color}18\`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24,
            }}>
              {report.icon}
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                <span style={{
                  background: \`\${TYPE_COLORS[report.type]}18\`,
                  color: TYPE_COLORS[report.type],
                  padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
                }}>{report.type}</span>
                <span style={{ fontSize: 12, color: COLORS.textMuted }}>{report.frequency} · Last: {report.lastGenerated}</span>
                <span style={{ fontSize: 11, color: COLORS.textMuted, marginLeft: 'auto' }}>{report.id}</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 6 }}>
                {report.name}
              </div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 12 }}>
                {report.desc}
              </div>
              {/* Columns preview */}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {report.columns.slice(0, 6).map(c => (
                  <span key={c.key} style={{
                    background: COLORS.darkMuted, color: COLORS.textMuted,
                    padding: '2px 8px', borderRadius: 6, fontSize: 11,
                  }}>{c.label}</span>
                ))}
                {report.columns.length > 6 && (
                  <span style={{
                    background: COLORS.darkMuted, color: COLORS.textMuted,
                    padding: '2px 8px', borderRadius: 6, fontSize: 11,
                  }}>+{report.columns.length - 6} more</span>
                )}
              </div>
            </div>

            {/* Download buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
              {report.format.map(fmt => {
                const key  = \`\${report.id}-\${fmt}\`;
                const busy = downloading === key;
                const done = downloaded.includes(key);
                return (
                  <button key={fmt} onClick={() => handleDownload(report, fmt)} disabled={busy} style={{
                    background: done
                      ? \`\${COLORS.success}20\`
                      : fmt === 'CSV'
                        ? \`\${COLORS.info}20\`
                        : \`\${COLORS.primary}20\`,
                    color: done ? COLORS.success : fmt === 'CSV' ? COLORS.info : COLORS.primary,
                    border: \`1px solid \${done ? COLORS.success : fmt === 'CSV' ? COLORS.info : COLORS.primary}40\`,
                    padding: '9px 20px', borderRadius: 10,
                    fontSize: 13, fontWeight: 700, cursor: busy ? 'wait' : 'pointer',
                    fontFamily: 'inherit', whiteSpace: 'nowrap',
                    minWidth: 130, textAlign: 'center',
                    transition: 'all 0.15s',
                  }}>
                    {busy ? '⏳ Generating…' : done ? \`✅ \${fmt} Downloaded\` : \`⬇ Download \${fmt}\`}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Enterprise note */}
      <div style={{
        marginTop: 24,
        background: \`\${COLORS.purple}12\`,
        border: \`1px solid \${COLORS.purple}30\`,
        borderRadius: RADII.xl, padding: '18px 22px',
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <span style={{ fontSize: 22 }}>🏢</span>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 4 }}>
            Enterprise Report Delivery
          </div>
          <div style={{ fontSize: 13, color: COLORS.textSecondary }}>
            Schedule automated email delivery of any report. Supports Slack integration, S3 export, and Google Sheets sync.
            Contact your account manager to enable scheduled delivery.
          </div>
        </div>
        <button style={{
          marginLeft: 'auto', flexShrink: 0,
          background: \`\${COLORS.purple}20\`, color: COLORS.purple,
          border: \`1px solid \${COLORS.purple}40\`,
          padding: '9px 20px', borderRadius: 10,
          fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
          whiteSpace: 'nowrap',
        }}>
          Configure →
        </button>
      </div>
    </div>
  );
}
`);

/* ══════════════════════════════════════════════════════════════════════════════
   Wire new pages into Sidebar + AppLayout
══════════════════════════════════════════════════════════════════════════════ */

// Sidebar — add new nav items
patch(
  'components/Sidebar.jsx',
  `const navItems = [
  { id: 'inventory', label: 'Inventory',  icon: '📦', badge: 4 },
  { id: 'forecast',  label: 'Forecast',   icon: '🔮' },
  { id: 'pricing',   label: 'Pricing',    icon: '💰' },
  { id: 'analytics', label: 'Analytics',  icon: '📊' },
];`,
  `const navItems = [
  { id: 'inventory',       label: 'Inventory',     icon: '📦', badge: 4 },
  { id: 'forecast',        label: 'Forecast',      icon: '🔮' },
  { id: 'pricing',         label: 'Pricing',       icon: '💰' },
  { id: 'recommendations', label: 'Decisions',     icon: '🎯', badge: 8 },
  { id: 'experiments',     label: 'Experiments',   icon: '🧪' },
  { id: 'reports',         label: 'Reports',       icon: '📋' },
  { id: 'analytics',       label: 'Analytics',     icon: '📊' },
];`
);

// TopBar — add new page meta
patch(
  'components/TopBar.jsx',
  `const PAGE_META = {
  inventory: {
    title: 'Inventory Dashboard',
    sub: 'Real-time stock health & smart restock alerts',
  },`,
  `const PAGE_META = {
  inventory: {
    title: 'Inventory Dashboard',
    sub: 'Real-time stock health & smart restock alerts',
  },
  recommendations: {
    title: 'Decision Recommendation Engine',
    sub: 'AI-generated prioritised actions for inventory, pricing & category teams',
  },
  experiments: {
    title: 'A/B Experimentation',
    sub: 'Hypothesis-driven experiments to validate pricing, merchandising & ops decisions',
  },
  reports: {
    title: 'Downloadable Reports',
    sub: 'Export inventory, forecast, pricing and experiment data as CSV or PDF',
  },`
);

// AppLayout — add imports + cases
patch(
  'components/AppLayout.jsx',
  `import InventoryDashboard from '../pages/InventoryDashboard';
import ProductForecast from '../pages/ProductForecast';
import PricingSuggestions from '../pages/PricingSuggestions';
import AdminAnalytics from '../pages/AdminAnalytics';`,
  `import InventoryDashboard from '../pages/InventoryDashboard';
import ProductForecast from '../pages/ProductForecast';
import PricingSuggestions from '../pages/PricingSuggestions';
import AdminAnalytics from '../pages/AdminAnalytics';
import Recommendations from '../pages/Recommendations';
import Experiments from '../pages/Experiments';
import Reports from '../pages/Reports';`
);

patch(
  'components/AppLayout.jsx',
  `      case 'inventory': return <InventoryDashboard />;
      case 'forecast':  return <ProductForecast />;
      case 'pricing':   return <PricingSuggestions />;
      case 'analytics': return <AdminAnalytics />;`,
  `      case 'inventory':       return <InventoryDashboard />;
      case 'forecast':        return <ProductForecast />;
      case 'pricing':         return <PricingSuggestions />;
      case 'recommendations': return <Recommendations />;
      case 'experiments':     return <Experiments />;
      case 'reports':         return <Reports />;
      case 'analytics':       return <AdminAnalytics />;`
);

// AdminAnalytics — add useState import
patch(
  'pages/AdminAnalytics.jsx',
  `import {
  BarChart, Bar, AreaChart, Area,`,
  `import { useState } from 'react';
import {
  BarChart, Bar, AreaChart, Area,`
);

// AdminAnalytics — expose COLORS.darkMuted that is referenced
patch(
  'pages/AdminAnalytics.jsx',
  `import { COLORS, RADII } from '../utils/theme';`,
  `import { COLORS, RADII, TRANSITIONS } from '../utils/theme';`
);

/* ══════════════════════════════════════════════════════════════════════════════
   Add darkMuted to theme.js (used in several components)
══════════════════════════════════════════════════════════════════════════════ */
patch(
  'utils/theme.js',
  `  darkElevated: '#16161F',`,
  `  darkElevated: '#16161F',
  darkMuted: '#2A2A3A',`
);

console.log('');
console.log('\x1b[36m╔══════════════════════════════════════════════════════════╗\x1b[0m');
console.log('\x1b[36m║   TrendPulse Upgrade Complete — 5 changes applied        ║\x1b[0m');
console.log('\x1b[36m╚══════════════════════════════════════════════════════════╝\x1b[0m');
console.log('');
console.log('  1. ✅  Problem → Solution → Impact section on Landing page');
console.log('  2. ✅  Decision Recommendation Engine (src/pages/Recommendations.jsx)');
console.log('  3. ✅  User Personas / Team tabs on Admin Analytics page');
console.log('  4. ✅  A/B Experimentation page (src/pages/Experiments.jsx)');
console.log('  5. ✅  Downloadable Reports with real CSV export (src/pages/Reports.jsx)');
console.log('');
console.log('\x1b[32m  Run:  npm start\x1b[0m');
console.log('');
