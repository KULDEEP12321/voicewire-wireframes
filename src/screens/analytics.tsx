import { Fragment } from 'react';
import { Icon, Frame, VariantBlock, Sparkline, MiniBars } from '../lib/Frame';
import { BuilderSidebar } from './builder';

// ============================================================================
// ANALYTICS — performance & reporting across calls, agents, outcomes.
// V1: KPI dashboard with chart grid
// V2: Funnel / conversion view (dial → connect → qualify → book)
// V3: Compare — agent vs agent / period vs period side-by-side
// ============================================================================

export function AnalyticsScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Analytics</h2>
          <p className="blurb">Performance reporting. Three angles: an overview dashboard, the funnel, and a side-by-side comparison.</p>
        </div>
        <div className="right"><span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>3 variants</span></div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="KPI dashboard" desc="The default. Headline metrics, time-series chart, breakdowns by agent and outcome. Familiar from Posthog or Mixpanel.">
          <Frame url="voicewire.ai/analytics" theme="dark" tall><AnalyticsDashboard /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="Funnel" desc="Dial → Connected → Qualified → Patched / Booked. The conversion-rate view. Click any stage to see who dropped.">
          <Frame url="voicewire.ai/analytics/funnel" theme="dark" tall><AnalyticsFunnel /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="Compare" desc="Side-by-side cohorts — Lead Qualifier vs Demo Booker, or this week vs last. The 'which one is better' question.">
          <Frame url="voicewire.ai/analytics/compare" theme="dark" tall><AnalyticsCompare /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

const AnalyticsSidebar = () => BuilderSidebar();

// ----------------------------------------------------------------------------
// V1 — KPI dashboard
// ----------------------------------------------------------------------------
function AnalyticsDashboard() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      <AnalyticsSidebar />
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs"><Icon name="bar-chart-3" size={14} /><span className="now">Analytics</span></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Last 30 days</button>
            <button className="btn btn--secondary btn--sm"><Icon name="bot" size={12} /> All agents</button>
            <button className="btn btn--secondary btn--sm"><Icon name="download" size={12} /> Export</button>
            <button className="btn btn--ghost btn--sm btn--icon"><Icon name="share-2" size={13} /></button>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* KPI row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
            <BigKpi label="Calls dialed" value="28,402" delta="+12%" tone="green" series={1} />
            <BigKpi label="Connect rate" value="34.2%" delta="+4.1pp" tone="green" series={2} />
            <BigKpi label="Hot leads" value="847" delta="+23%" tone="green" series={3} />
            <BigKpi label="Demos booked" value="142" delta="+18%" tone="green" series={4} />
            <BigKpi label="Cost / hot lead" value="$3.41" delta="-$0.84" tone="green" series={5} />
          </div>

          {/* Main chart */}
          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: 14.5, fontWeight: 600, margin: 0 }}>Calls over time</h3>
                <p style={{ fontSize: 12, color: 'var(--fg-muted)', margin: '2px 0 0' }}>Stacked by outcome · last 30 days</p>
              </div>
              <div style={{ display: 'flex', gap: 14 }}>
                <Legend tone="var(--status-hot)" label="Hot" value="847" />
                <Legend tone="var(--status-qualified)" label="Qualified" value="1,204" />
                <Legend tone="var(--status-warm)" label="Warm" value="2,331" />
                <Legend tone="var(--fg-muted)" label="Cold / VM" value="5,720" />
              </div>
            </div>
            <div style={{ padding: '20px 24px' }}>
              <StackedAreaChart width={1100} height={220} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-faint)' }}>
                {['Aug 25', 'Sep 1', 'Sep 8', 'Sep 15', 'Sep 22', 'Sep 29'].map(d => <span key={d}>{d}</span>)}
              </div>
            </div>
          </div>

          {/* Two-col breakdowns */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
            <div className="card" style={{ padding: 0 }}>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>Agent performance</h3>
                <button className="btn btn--ghost btn--sm">View all <Icon name="arrow-right" size={11} /></button>
              </div>
              <div>
                <AgentRow2 name="SaaS Demo Booker" calls="9,420" connect="38%" hot="412" cost="$2.89" />
                <AgentRow2 name="Outbound Lead Qualifier" calls="12,840" connect="34%" hot="287" cost="$3.20" />
                <AgentRow2 name="Renewal Reminder" calls="4,210" connect="42%" hot="98" cost="$3.78" />
                <AgentRow2 name="NPS Survey Bot" calls="1,932" connect="51%" hot="50" cost="$4.12" muted />
              </div>
            </div>

            <div className="card" style={{ padding: 0 }}>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>Connect rate by hour</h3>
                <p style={{ fontSize: 11.5, color: 'var(--fg-muted)', margin: '2px 0 0', fontFamily: 'var(--font-mono)' }}>local time · weekday avg</p>
              </div>
              <div style={{ padding: '18px 18px 14px' }}>
                <Heatmap />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BigKpi({ label, value, delta, tone, series }: any) {
  const tones = { green: 'var(--status-qualified)', red: 'var(--status-hot)' };
  return (
    <div className="card" style={{ padding: 14 }}>
      <div className="eyebrow" style={{ fontSize: 10, marginBottom: 10 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 600, color: 'var(--fg)', letterSpacing: '-0.02em', fontFeatureSettings: '"tnum"' }}>{value}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: tones[tone] }}>{delta}</span>
        <Sparkline width={56} height={20} seed={series} color={tones[tone]} />
      </div>
    </div>
  );
}

function Legend({ tone, label, value }: any) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ width: 10, height: 10, borderRadius: 2, background: tone }}></span>
      <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>{label}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg)' }}>{value}</span>
    </div>
  );
}

// Hand-rolled stacked-area chart
function StackedAreaChart({ width = 1000, height = 220 }: any) {
  const N = 30;
  const series = [
    { color: 'var(--fg-muted)',         seed: 1.2, max: 0.55 }, // cold
    { color: 'var(--status-warm)',      seed: 2.1, max: 0.28 }, // warm
    { color: 'var(--status-qualified)', seed: 3.4, max: 0.12 }, // qualified
    { color: 'var(--status-hot)',       seed: 4.7, max: 0.08 }, // hot
  ];
  // Build columns of cumulative values
  const cols: Array<Array<{ v: number; bottom: number; top: number }>> = [];
  for (let i = 0; i < N; i++) {
    let acc = 0;
    const vals = series.map(s => {
      const v = (Math.sin(i * 0.4 + s.seed) * 0.25 + Math.cos(i * 0.18 + s.seed) * 0.2 + 0.55) * s.max;
      const out = { v, bottom: acc, top: acc + v };
      acc += v;
      return out;
    });
    cols.push(vals);
  }
  const max = Math.max(...cols.map(c => c[c.length - 1].top));
  const xs = i => (i / (N - 1)) * width;
  const ys = v => height - (v / max) * (height - 8) - 4;

  const paths = series.map((s, si) => {
    const top = cols.map((c, i) => `${xs(i)},${ys(c[si].top)}`).join(' L ');
    const bot = cols.map((c, i) => `${xs(i)},${ys(c[si].bottom)}`).slice().reverse().join(' L ');
    return `M ${top} L ${bot} Z`;
  });
  const topLineD = `M ${cols.map((c, i) => `${xs(i)},${ys(c[c.length-1].top)}`).join(' L ')}`;
  return (
    <svg width={width} height={height} style={{ display: 'block', maxWidth: '100%', height: 'auto' }} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      {/* grid */}
      {[0.25, 0.5, 0.75, 1].map((g, i) => (
        <line key={i} x1={0} x2={width} y1={ys(max * g)} y2={ys(max * g)} stroke="var(--border)" strokeWidth="1" strokeDasharray="2 4" />
      ))}
      {paths.map((d, i) => (
        <path key={i} d={d} fill={series[i].color} opacity={0.85} />
      ))}
      <path d={topLineD} fill="none" stroke="var(--fg)" strokeWidth="1.2" opacity="0.2" />
    </svg>
  );
}

function AgentRow2({ name, calls, connect, hot, cost, muted }: any) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 80px 80px 70px 80px', gap: 14, padding: '12px 18px', borderBottom: '1px solid var(--border)', alignItems: 'center', opacity: muted ? 0.6 : 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--bg-surface-2)', display: 'grid', placeItems: 'center' }}>
          <Icon name="bot" size={14} style={{ color: 'var(--fg-muted)' }} />
        </div>
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg)' }}>{name}</span>
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-soft)' }}>{calls}</div>
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg)' }}>{connect}</div>
        <MiniBars width={70} height={12} count={10} color="var(--teal)" seed={connect.length} />
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--status-hot)', fontWeight: 600 }}>{hot}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-muted)' }}>{cost}</div>
    </div>
  );
}

// Heatmap — 7 days x 14 hours
function Heatmap() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const hours = ['8a','9a','10a','11a','12p','1p','2p','3p','4p','5p','6p'];
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: `36px repeat(${hours.length}, 1fr)`, gap: 3 }}>
        <span></span>
        {hours.map(h => <span key={h} style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--fg-faint)', textAlign: 'center' }}>{h}</span>)}
        {days.map((d, di) => (
          <Fragment key={d}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-muted)', alignSelf: 'center' }}>{d}</span>
            {hours.map((_, hi) => {
              const v = Math.abs(Math.sin(di * 1.4 + hi * 0.6) * 0.5 + Math.cos(di * 0.8 + hi * 0.3) * 0.35) * 0.9;
              const alpha = 0.08 + v * 0.85;
              const peak = di < 4 && (hi === 1 || hi === 2 || hi === 5);
              return (
                <div key={hi} style={{
                  height: 22, borderRadius: 3,
                  background: peak ? `rgba(38,224,194,${0.4 + v * 0.5})` : `rgba(31,213,249,${alpha})`,
                  border: peak ? '1px solid rgba(38,224,194,0.5)' : '1px solid transparent',
                }}></div>
              );
            })}
          </Fragment>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-muted)' }}>
        <span>Best window · <span style={{ color: 'var(--status-qualified)' }}>Tue–Wed 10a–11a</span></span>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <span>Less</span>
          {[0.1, 0.3, 0.5, 0.7, 0.95].map(a => (
            <span key={a} style={{ width: 14, height: 10, background: `rgba(31,213,249,${a})`, borderRadius: 2 }}></span>
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V2 — Funnel
// ----------------------------------------------------------------------------
function AnalyticsFunnel() {
  const stages = [
    { name: 'Dialed',     value: 28402, pct: 100,  color: 'var(--fg-soft)', delta: '+12% vs prev' },
    { name: 'Connected',  value: 9714,  pct: 34.2, color: 'var(--teal)',           delta: '+4.1pp connect rate' },
    { name: 'Engaged',    value: 5421,  pct: 19.1, color: 'var(--status-warm)',     delta: 'avg 1:42 talk time' },
    { name: 'Qualified',  value: 1204,  pct: 4.2,  color: 'var(--status-qualified)', delta: '+38 vs prev' },
    { name: 'Hot · patched', value: 847, pct: 2.98, color: 'var(--status-hot)',      delta: '+23% vs prev' },
    { name: 'Booked',     value: 142,   pct: 0.50, color: 'var(--brass)',           delta: '$487 ARR / booking' },
  ];
  const maxValue = stages[0].value;
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      <AnalyticsSidebar />
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs"><Icon name="bar-chart-3" size={14} /><span className="now">Funnel</span></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Last 30 days</button>
            <button className="btn btn--secondary btn--sm"><Icon name="bot" size={12} /> Lead Qualifier</button>
            <button className="btn btn--ghost btn--sm"><Icon name="git-compare" size={12} /> Compare</button>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: '24px 36px', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
          {/* The funnel itself */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="eyebrow">// conversion funnel</div>
            {stages.map((s, i) => {
              const widthPct = Math.max(20, (s.value / maxValue) * 100);
              const next = stages[i + 1];
              const dropPct = next ? ((s.value - next.value) / s.value * 100).toFixed(1) : null;
              return (
                <Fragment key={s.name}>
                  <div style={{ display: 'flex', alignItems: 'stretch', gap: 14 }}>
                    <div style={{ width: 180, paddingTop: 4 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg)' }}>{s.name}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', marginTop: 2 }}>{s.delta}</div>
                    </div>
                    <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center' }}>
                      <div style={{
                        height: 44, width: `${widthPct}%`,
                        background: s.color,
                        opacity: 0.9,
                        borderRadius: 6,
                        display: 'flex', alignItems: 'center', padding: '0 14px', gap: 12,
                        color: i === 0 ? 'var(--fg-inverse)' : 'white',
                      }}>
                        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 17, fontWeight: 600, fontFeatureSettings: '"tnum"' }}>{s.value.toLocaleString()}</span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.8 }}>{s.pct}% of dials</span>
                      </div>
                    </div>
                  </div>
                  {dropPct && (
                    <div style={{ display: 'flex', gap: 14, marginLeft: 194 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '2px 0' }}>
                        <Icon name="arrow-down" size={11} style={{ color: 'var(--fg-faint)' }} />
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-muted)' }}>−{dropPct}% drop · {(s.value - next.value).toLocaleString()} leads</span>
                      </div>
                    </div>
                  )}
                </Fragment>
              );
            })}
          </div>

          {/* Right rail */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, overflow: 'hidden' }}>
            <div className="card" style={{ padding: 16 }}>
              <div className="eyebrow" style={{ marginBottom: 8 }}>// biggest leak</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg)' }}>Connected → Engaged</div>
              <div style={{ fontSize: 12.5, color: 'var(--fg-muted)', marginTop: 4, lineHeight: 1.5 }}>
                44% drop. Most calls disconnect within the first 20 seconds — try shorter opener.
              </div>
              <div style={{ marginTop: 12, padding: 10, background: 'var(--bg-muted)', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-soft)' }}>
                "Hey Marcus, this is Pipe from VoiceWire. Caught you at an OK time?"
              </div>
              <button className="btn btn--secondary btn--sm" style={{ marginTop: 12 }}><Icon name="git-fork" size={12} /> A/B test opener</button>
            </div>

            <div className="card" style={{ padding: 16, flex: 1 }}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>// drop reasons · stage</div>
              <DropReason label="No answer / VM" pct={62} value="11,420" />
              <DropReason label="Not interested" pct={18} value="3,320" />
              <DropReason label="DNC requested" pct={9} value="1,660" />
              <DropReason label="No budget" pct={7} value="1,290" />
              <DropReason label="Other" pct={4} value="710" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DropReason({ label, pct, value }: any) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontSize: 12.5, color: 'var(--fg)' }}>{label}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>{value} · {pct}%</span>
      </div>
      <div style={{ height: 6, background: 'var(--bg-muted)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: 'var(--fg-muted)', borderRadius: 3 }}></div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V3 — Compare
// ----------------------------------------------------------------------------
function AnalyticsCompare() {
  const A = { name: 'SaaS Demo Booker',     tone: 'var(--teal)',         seed: 2.3 };
  const B = { name: 'Outbound Lead Qualifier', tone: 'var(--brass)',     seed: 5.7 };
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      <AnalyticsSidebar />
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs"><Icon name="git-compare" size={14} /><span className="now">Compare</span></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Last 30 days</button>
            <button className="btn btn--secondary btn--sm"><Icon name="plus" size={12} /> Add cohort</button>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Cohort pickers */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <CohortPicker color={A.tone} label="Cohort A" name={A.name} filter="All calls · this month" />
            <CohortPicker color={B.tone} label="Cohort B" name={B.name} filter="All calls · this month" />
          </div>

          {/* Metric rows */}
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <CompareHeader />
            <CompareRow metric="Calls dialed"  A="9,420"  B="12,840"  AB={A.tone} BB={B.tone} winner="B" pct="+36%" />
            <CompareRow metric="Connect rate"  A="38.4%"  B="34.1%"   AB={A.tone} BB={B.tone} winner="A" pct="+4.3pp" />
            <CompareRow metric="Avg talk time" A="2:41"   B="1:52"    AB={A.tone} BB={B.tone} winner="A" pct="+47%" />
            <CompareRow metric="Qualified rate" A="6.1%"   B="2.8%"   AB={A.tone} BB={B.tone} winner="A" pct="+3.3pp" />
            <CompareRow metric="Hot leads"     A="412"    B="287"     AB={A.tone} BB={B.tone} winner="A" pct="+44%" />
            <CompareRow metric="Demos booked"  A="94"     B="48"      AB={A.tone} BB={B.tone} winner="A" pct="+96%" />
            <CompareRow metric="Cost / hot lead" A="$2.89" B="$3.20"  AB={A.tone} BB={B.tone} winner="A" pct="−$0.31" />
          </div>

          {/* Trend chart */}
          <div className="card" style={{ padding: 0, flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '12px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: 13.5, fontWeight: 600, margin: 0 }}>Hot leads · daily</h3>
              <div style={{ display: 'flex', gap: 14 }}>
                <Legend tone={A.tone} label="A · Demo Booker" value="412" />
                <Legend tone={B.tone} label="B · Lead Qualifier" value="287" />
              </div>
            </div>
            <div style={{ flex: 1, padding: '14px 20px', display: 'flex', alignItems: 'center' }}>
              <DualLineChart width={1080} height={140} colorA={A.tone} colorB={B.tone} seedA={A.seed} seedB={B.seed} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CohortPicker({ color, label, name, filter }: any) {
  return (
    <div className="card" style={{ padding: 14, borderLeft: `3px solid ${color}` }}>
      <div className="eyebrow" style={{ marginBottom: 8 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 6, background: 'var(--bg-surface-2)', display: 'grid', placeItems: 'center' }}>
          <Icon name="bot" size={15} style={{ color }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg)' }}>{name}</div>
          <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{filter}</div>
        </div>
        <button className="btn btn--icon btn--sm btn--ghost"><Icon name="chevron-down" size={13} /></button>
      </div>
    </div>
  );
}

function CompareHeader() {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 100px',
      gap: 14, padding: '10px 18px',
      background: 'var(--bg-muted)',
      borderBottom: '1px solid var(--border)',
      fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-muted)',
      textTransform: 'uppercase', letterSpacing: '0.16em', fontWeight: 600,
    }}>
      <span>Metric</span><span>Cohort A</span><span>Cohort B</span><span style={{ textAlign: 'right' }}>Δ</span>
    </div>
  );
}

function CompareRow({ metric, A, B, AB, BB, winner, pct }: any) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 100px',
      gap: 14, padding: '12px 18px', alignItems: 'center',
      borderBottom: '1px solid var(--border)',
    }}>
      <span style={{ fontSize: 13, color: 'var(--fg)' }}>{metric}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600, color: winner === 'A' ? AB : 'var(--fg-soft)' }}>{A}</span>
        {winner === 'A' && <Icon name="trending-up" size={12} style={{ color: AB }} />}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 600, color: winner === 'B' ? BB : 'var(--fg-soft)' }}>{B}</span>
        {winner === 'B' && <Icon name="trending-up" size={12} style={{ color: BB }} />}
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--status-qualified)', textAlign: 'right', fontWeight: 600 }}>{pct}</span>
    </div>
  );
}

function DualLineChart({ width = 1000, height = 140, colorA, colorB, seedA, seedB }: any) {
  const N = 30;
  const pts = (seed: number, amp: number) => {
    const arr: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < N; i++) {
      const v = (Math.sin(i * 0.45 + seed) * 0.4 + Math.cos(i * 0.2 + seed * 2) * 0.3 + 0.55) * amp;
      arr.push({ x: (i / (N - 1)) * width, y: height - v * (height - 16) - 6 });
    }
    return arr;
  };
  const a = pts(seedA, 0.9);
  const b = pts(seedB, 0.55);
  const dA = `M ${a.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')}`;
  const dAfill = `${dA} L ${width},${height} L 0,${height} Z`;
  const dB = `M ${b.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')}`;
  return (
    <svg width={width} height={height} style={{ display: 'block', maxWidth: '100%' }} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      {[0.25, 0.5, 0.75, 1].map((g, i) => (
        <line key={i} x1={0} x2={width} y1={height - (height - 16) * g - 6} y2={height - (height - 16) * g - 6} stroke="var(--border)" strokeDasharray="2 4" />
      ))}
      <path d={dAfill} fill={colorA} opacity="0.12" />
      <path d={dA} fill="none" stroke={colorA} strokeWidth="1.8" strokeLinecap="round" />
      <path d={dB} fill="none" stroke={colorB} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="0" />
    </svg>
  );
}
