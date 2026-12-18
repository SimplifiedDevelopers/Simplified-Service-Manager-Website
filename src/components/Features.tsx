const FEATURES = [
  {
    icon: '🧰',
    title: 'Dispatch board',
    body: 'A live, color-coded board of every technician\'s day — drag and drop jobs onto whoever\'s free, reassign on the fly, and watch completed jobs fade so you always know what\'s still open.',
  },
  {
    icon: '📅',
    title: 'Calendar & scheduling',
    body: 'Week, day, month, and year views with color-coded appointments, live search across every booking, and reminders so nothing gets missed. An appointment turns into a work order without retyping the customer, site, or time.',
  },
  {
    icon: '📋',
    title: 'Work orders, start to finish',
    body: 'Every job moves through open, scheduled, in progress, and completed — with a close-out checklist, photos and documents, and customer signature capture right on the tech\'s device.',
  },
  {
    icon: '📍',
    title: 'GPS tracking',
    body: 'See where your team actually is — real arrival and departure times per job, a live current-location view, and a drive-route trail for the day. Vans with a tracker fitted draw the whole route, even when nobody has the app open.',
  },
  {
    icon: '⏱️',
    title: 'Time clock & payroll',
    body: 'Technicians clock in and out per job or for the day. Office can review and correct logged time, and payroll summaries roll up by pay period automatically.',
  },
  {
    icon: '👥',
    title: 'Customers & sites',
    body: 'Keep every customer\'s job sites, contacts, and history in one place — the jobs done, the estimates and invoices raised, what they\'ve paid and what they still owe — searchable instantly from anywhere in the app.',
  },
  {
    icon: '📄',
    title: 'Estimates & invoices',
    body: 'Quote from your own price list and email a branded estimate the customer approves from their own link. Turn it into a work order or an invoice, then take payment by card or bank transfer online. Recurring invoices and late fees are built in.',
  },
  {
    icon: '💬',
    title: 'Email, texting & calls',
    body: 'The office mailbox, text conversations with customers, and call history with recordings and voicemails all live inside the app, next to the customers and jobs they\'re about.',
  },
  {
    icon: '📣',
    title: 'Outreach & follow-ups',
    body: 'Automatic nudges after an estimate is sent or an invoice falls due, by email, text, or both. Marketing email campaigns, service reminders, and scheduled posts to Facebook and Instagram run from the same place.',
  },
  {
    icon: '📊',
    title: 'Reports',
    body: 'Ready-made reports on customers, jobs, inventory, estimates, invoices, and sales, plus custom reports you build and save yourself. Print any of them or export to a spreadsheet.',
  },
  {
    icon: '📱',
    title: 'Works from any phone',
    body: 'Install it straight to a technician\'s home screen like a real app — no App Store, no separate download, still works from the truck.',
  },
  {
    icon: '🔌',
    title: 'Integrations',
    body: 'Connect the accounts you already use: Gmail for the office mailbox, Stripe for online payments, Google Drive for backups, Facebook, Instagram, and X for posts, Simplified VoIP for calls and texts, and GPS trackers for your vans.',
  },
];

export function Features() {
  return (
    <section id="features" className="section">
      <div className="container">
        <span className="eyebrow">Features</span>
        <h2 className="section-heading">Everything a field service team needs, in one place</h2>
        <p className="section-sub" style={{ marginBottom: '3rem' }}>
          Built for dispatchers, technicians, and the office staff keeping it all running.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {FEATURES.map((f) => (
            <div
              key={f.title}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '1.75rem',
              }}
            >
              <div style={{ fontSize: '28px', marginBottom: '1rem' }}>{f.icon}</div>
              <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, marginBottom: '0.5rem' }}>{f.title}</h3>
              <p style={{ fontSize: '14.5px', color: 'var(--muted)', lineHeight: 1.6 }}>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
