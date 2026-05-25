import { Icon, Frame, VariantBlock, Waveform } from '../lib/Frame';
import { BuilderSidebar } from './builder';

// ============================================================================
// CALLS & TRANSCRIPTS — call log + transcript viewer
// ============================================================================

export function CallsScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Calls & transcripts</h2>
          <p className="blurb">The post-call review surface. List on the left, transcript on the right. Two takes on how the transcript reads.</p>
        </div>
        <div className="right"><span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>3 variants</span></div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="List + transcript split (default)" desc="Email-client style. Filterable list left, full transcript with playback right.">
          <Frame url="voicewire.ai/calls" theme="dark" tall><CallsSplit /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="Transcript fullscreen with timeline" desc="When the user clicks into a single call. Audio scrubber at top, transcript follows playback, sidebar with summary + extracted data.">
          <Frame url="voicewire.ai/calls/c_19f3" theme="dark" tall><TranscriptFullscreen /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="Call log table" desc="Pure data view for export and bulk action — no transcript pane, more rows on screen.">
          <Frame url="voicewire.ai/calls" theme="dark" tall><CallsTable /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

function CallsSplit() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 380px 1fr' }}>
      {BuilderSidebar()}

      {/* call list */}
      <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg-muted)' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Calls</h3>
          <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            <button className="btn btn--ghost btn--sm" style={{ background: 'var(--bg-surface-2)', color: 'var(--fg)' }}>All <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-muted)', marginLeft: 4 }}>847</span></button>
            <button className="btn btn--ghost btn--sm">Hot <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--status-hot)', marginLeft: 4 }}>34</span></button>
            <button className="btn btn--ghost btn--sm">Qualified</button>
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <CallListItem time="2:47p" name="Marcus Reilly" co="Northwind Auto" preview="Yeah, we're spending about $4k/month on cold calling…" outcome="hot" selected />
          <CallListItem time="2:38p" name="Sam Patel" co="Garage Inc" preview="Right, but I don't have budget for another tool—" outcome="warm" />
          <CallListItem time="2:21p" name="Erin Kim" co="Linear" preview="Sure, I can do Friday at 2pm if that works." outcome="qualified" />
          <CallListItem time="2:08p" name="Beth O'Connell" co="—" preview="Voicemail · 18s" outcome="cold" />
          <CallListItem time="1:54p" name="Aarav Singh" co="ZipRecruiter" preview="Honestly, the SDR cost has been killing us…" outcome="hot" />
          <CallListItem time="1:42p" name="Diego Vargas" co="Hex" preview="Take me off the list please." outcome="dnc" />
          <CallListItem time="1:31p" name="Renata Volkov" co="Hex Labs" preview="Send me an email with the pricing." outcome="qualified" />
          <CallListItem time="1:14p" name="Casey Holloway" co="Mod Op" preview="Tell me more about how it works—" outcome="warm" />
        </div>
      </div>

      {/* transcript */}
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <h2 style={{ fontSize: 17, fontWeight: 600, margin: 0 }}>Marcus Reilly</h2>
              <span className="badge badge--red">HOT</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>Northwind Auto · CEO · 2:47pm · 3:21 duration</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="user-check" size={12} /> Patch to me</button>
            <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Book demo</button>
            <button className="btn btn--icon btn--sm btn--ghost"><Icon name="more-horizontal" size={14} /></button>
          </div>
        </div>

        {/* audio scrubber */}
        <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)', background: 'var(--bg-muted)', display: 'flex', alignItems: 'center', gap: 14 }}>
          <button className="btn btn--icon btn--sm btn--secondary"><Icon name="play" size={12} /></button>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>1:18</span>
          <div style={{ flex: 1, position: 'relative' }}>
            <Waveform width={400} height={28} bars={50} active={0.4} color="var(--teal)" />
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>3:21</span>
          <button className="btn btn--ghost btn--sm" style={{ fontFamily: 'var(--font-mono)' }}>1x</button>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <TranscriptLine time="0:00" speaker="Pipe" line="Hey Marcus, this is Pipe from VoiceWire. Caught you at an OK time?" />
          <TranscriptLine time="0:04" speaker="Marcus" line="Uh, sure, what's this about?" />
          <TranscriptLine time="0:08" speaker="Pipe" line="Quick one. We help dealerships book service appointments automatically. Northwind's running 4 locations — what are you using today for follow-up calls?" />
          <TranscriptLine time="0:18" speaker="Marcus" line="Yeah, we're spending about $4k a month on cold calling, two SDRs. They're decent but the turnover is brutal." highlight />
          <TranscriptLine time="0:31" speaker="Pipe" line="That tracks. Most of our customers cut SDR cost by 60-80% in the first quarter. Worth a 15-minute look on Friday?" />
          <TranscriptLine time="0:42" speaker="Marcus" line="Friday's tight. How about Tuesday after lunch?" />
        </div>
      </div>
    </div>
  );
}

function CallListItem({ time, name, co, preview, outcome, selected }: any) {
  const dots = { hot: 'var(--status-hot)', warm: 'var(--status-warm)', qualified: 'var(--status-qualified)', cold: 'var(--fg-muted)', dnc: 'var(--fg-faint)' };
  return (
    <div style={{
      display: 'flex', gap: 12, padding: '12px 18px',
      borderBottom: '1px solid var(--border)',
      borderLeft: `3px solid ${selected ? 'var(--teal)' : 'transparent'}`,
      background: selected ? 'var(--bg-surface)' : 'transparent',
      cursor: 'pointer',
    }}>
      <div style={{ width: 7, height: 7, borderRadius: 999, background: dots[outcome], marginTop: 6, flexShrink: 0 }}></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: 13, fontWeight: selected ? 600 : 500, color: 'var(--fg)' }}>{name}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-faint)' }}>{time}</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{co}</div>
        <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{preview}</div>
      </div>
    </div>
  );
}

function TranscriptLine({ time, speaker, line, highlight }: any) {
  const isAgent = speaker === 'Pipe';
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
      <div style={{ width: 38, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-faint)', textAlign: 'right', paddingTop: 2 }}>{time}</div>
      <div style={{
        width: 60, fontSize: 11, fontFamily: 'var(--font-mono)',
        color: isAgent ? 'var(--teal)' : 'var(--brass)',
        textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600,
        paddingTop: 2,
      }}>{speaker}</div>
      <div style={{ flex: 1, fontSize: 13.5, color: 'var(--fg)', lineHeight: 1.6, background: highlight ? 'var(--status-hot-soft)' : 'transparent', borderRadius: 4, padding: highlight ? '4px 8px' : 0, margin: highlight ? '-4px -8px' : 0 }}>
        {line}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V2 — Fullscreen single transcript
// ----------------------------------------------------------------------------
function TranscriptFullscreen() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr 320px' }}>
      {BuilderSidebar()}
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="phone" size={14} /> Calls <Icon name="chevron-right" size={12} />
            <span className="now">Marcus Reilly · Northwind Auto</span>
            <span className="badge badge--red" style={{ marginLeft: 8 }}>HOT</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="download" size={12} /> Export</button>
            <button className="btn btn--secondary btn--sm"><Icon name="share-2" size={12} /> Share</button>
            <button className="btn btn--primary btn--sm"><Icon name="user-check" size={12} /> Patch to me</button>
          </div>
        </div>

        {/* big audio scrubber */}
        <div style={{ padding: '20px 32px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <button className="btn btn--icon" style={{ width: 44, height: 44, borderRadius: 999, background: 'var(--teal)', borderColor: 'transparent', color: 'var(--bg)' }}>
              <Icon name="play" size={18} />
            </button>
            <div style={{ flex: 1 }}>
              <Waveform width={700} height={48} bars={80} active={0.4} color="var(--teal)" />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>1:18 / 3:21</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-faint)' }}>2:47pm · Today</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <button className="btn btn--ghost btn--sm" style={{ fontFamily: 'var(--font-mono)' }}>1x</button>
              <button className="btn btn--icon btn--sm btn--ghost"><Icon name="volume-2" size={14} /></button>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: '24px 40px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <TranscriptLine time="0:00" speaker="Pipe" line="Hey Marcus, this is Pipe from VoiceWire. Caught you at an OK time?" />
          <TranscriptLine time="0:04" speaker="Marcus" line="Uh, sure, what's this about?" />
          <TranscriptLine time="0:08" speaker="Pipe" line="Quick one. We help dealerships book service appointments automatically. Northwind's running 4 locations — what are you using today for follow-up calls?" />
          <TranscriptLine time="0:18" speaker="Marcus" line="Yeah, we're spending about $4k a month on cold calling, two SDRs. They're decent but the turnover is brutal." highlight />
          <TranscriptLine time="0:31" speaker="Pipe" line="That tracks. Most of our customers cut SDR cost by 60-80% in the first quarter. Worth a 15-minute look on Friday?" />
        </div>
      </div>

      {/* extracted data sidebar */}
      <div style={{ borderLeft: '1px solid var(--border)', background: 'var(--bg-muted)', padding: 22, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 10 }}>// summary</div>
          <p style={{ fontSize: 13, color: 'var(--fg)', lineHeight: 1.5, margin: 0 }}>
            Marcus is the CEO of Northwind Auto (4 locations). Spending $4k/mo on cold-call SDRs with high turnover. Open to a 15-min demo. Suggested <strong>Tuesday after lunch</strong>.
          </p>
        </div>

        <div>
          <div className="eyebrow" style={{ marginBottom: 10 }}>// extracted</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <DataRow label="Company" value="Northwind Auto" />
            <DataRow label="Title" value="CEO" />
            <DataRow label="Locations" value="4" />
            <DataRow label="Current spend" value="$4,000 / mo" />
            <DataRow label="Pain" value="SDR turnover" />
            <DataRow label="Next step" value="Demo · Tue 1pm" tone="green" />
          </div>
        </div>

        <div>
          <div className="eyebrow" style={{ marginBottom: 10 }}>// signals</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className="badge badge--green">budget confirmed</span>
            <span className="badge badge--green">decision-maker</span>
            <span className="badge badge--warm">timeline · soft</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DataRow({ label, value, tone }: any) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
      <span style={{ fontSize: 11.5, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{label}</span>
      <span style={{ fontSize: 12.5, color: tone === 'green' ? 'var(--status-qualified)' : 'var(--fg)', fontWeight: 500, fontFamily: tone === 'green' ? 'var(--font-mono)' : undefined }}>{value}</span>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V3 — Pure table
// ----------------------------------------------------------------------------
function CallsTable() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs"><Icon name="phone" size={14} /> <span className="now">Calls</span></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="download" size={12} /> Export CSV</button>
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: 28 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
              <Icon name="search" size={14} style={{ position: 'absolute', left: 10, top: 12, color: 'var(--fg-muted)' }} />
              <input className="input" style={{ paddingLeft: 32 }} placeholder="Search by name, number, or transcript…" />
            </div>
            <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Last 7 days</button>
            <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Outcome</button>
            <button className="btn btn--secondary btn--sm"><Icon name="bot" size={12} /> Agent</button>
          </div>
          <div className="card" style={{ padding: 0 }}>
            <div style={{
              display: 'grid', gridTemplateColumns: '80px 1.4fr 1fr 1fr 0.8fr 100px 80px 30px',
              gap: 12, padding: '10px 18px',
              borderBottom: '1px solid var(--border)',
              background: 'var(--bg-muted)',
              fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-muted)',
              textTransform: 'uppercase', letterSpacing: '0.16em', fontWeight: 600,
            }}>
              <span>Time</span><span>Lead</span><span>Number</span><span>Agent</span><span>Outcome</span><span>Duration</span><span>Score</span><span></span>
            </div>
            {[
              ['2:47p', 'Marcus Reilly', 'Northwind Auto', '+1 415 555 0142', 'Lead Qualifier', 'hot', '3:21', '92'],
              ['2:38p', 'Sam Patel', 'Garage Inc', '+1 415 555 0188', 'Lead Qualifier', 'warm', '2:04', '64'],
              ['2:21p', 'Erin Kim', 'Linear', '+1 415 555 0277', 'Demo Booker', 'qualified', '4:32', '88'],
              ['2:08p', "Beth O'Connell", '—', '+1 415 555 0341', 'Lead Qualifier', 'cold', '0:18', '12'],
              ['1:54p', 'Aarav Singh', 'ZipRecruiter', '+1 415 555 0099', 'Lead Qualifier', 'hot', '3:47', '89'],
              ['1:42p', 'Diego Vargas', 'Hex', '+1 415 555 0427', 'Demo Booker', 'dnc', '0:09', '0'],
              ['1:31p', 'Renata Volkov', 'Hex Labs', '+1 415 555 0561', 'Demo Booker', 'qualified', '2:48', '76'],
              ['1:14p', 'Casey Holloway', 'Mod Op', '+1 415 555 0623', 'Lead Qualifier', 'warm', '1:51', '58'],
              ['1:02p', 'Jordan Park', 'Notion', '+1 415 555 0738', 'Lead Qualifier', 'cold', '0:42', '22'],
              ['12:51p', 'Tomás Iglesias', 'Cuesta Bay', '+1 415 555 0817', 'Demo Booker', 'hot', '5:02', '94'],
            ].map((r, i) => <CallTableRow key={i} row={r} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function CallTableRow({ row }: any) {
  const [time, lead, co, num, agent, outcome, dur, score] = row;
  const tones = { hot: 'badge--red', warm: 'badge--warm', qualified: 'badge--green', cold: 'badge--ghost', dnc: 'badge--ghost' };
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '80px 1.4fr 1fr 1fr 0.8fr 100px 80px 30px',
      gap: 12, padding: '11px 18px', alignItems: 'center',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>{time}</div>
      <div>
        <div style={{ fontSize: 12.5, color: 'var(--fg)', fontWeight: 500 }}>{lead}</div>
        <div style={{ fontSize: 10.5, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)' }}>{co}</div>
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-soft)' }}>{num}</div>
      <div style={{ fontSize: 12, color: 'var(--fg-soft)' }}>{agent}</div>
      <span className={`badge ${tones[outcome]}`}>{outcome}</span>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>{dur}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: score >= 80 ? 'var(--status-qualified)' : score >= 50 ? 'var(--status-warm)' : 'var(--fg-muted)', fontWeight: 600 }}>{score}</div>
      <button className="btn btn--icon btn--sm btn--ghost"><Icon name="more-horizontal" size={14} /></button>
    </div>
  );
}
