import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Smartphone, CreditCard, Landmark, Wallet, Info } from 'lucide-react';
import campaignsData from '../data/campaigns.json';
import site from '../data/site.json';

const AMOUNTS = [500, 1000, 2500, 5000];
const FREQUENCIES = ['One-time', 'Monthly', 'Yearly'];
const METHODS = [
  { id: 'upi', label: 'UPI', icon: Smartphone },
  { id: 'card', label: 'Cards', icon: CreditCard },
  { id: 'netbanking', label: 'Net Banking', icon: Landmark },
  { id: 'wallet', label: 'Wallets', icon: Wallet },
];

export function DonationBox({
  defaultAmount = 1000,
  defaultCampaignId = '',
  compact = false,
}) {
  const { i18n } = useTranslation();
  const isHi = i18n.language === 'hi';

  const [frequency, setFrequency] = useState('One-time');
  const [amount, setAmount] = useState(AMOUNTS.includes(defaultAmount) ? defaultAmount : 1000);
  const [isCustom, setIsCustom] = useState(!AMOUNTS.includes(defaultAmount) && defaultAmount > 0);
  const [customValue, setCustomValue] = useState(!AMOUNTS.includes(defaultAmount) ? String(defaultAmount) : '');
  const [campaignId, setCampaignId] = useState(defaultCampaignId || 'general');
  const [dedicationType, setDedicationType] = useState('none');
  const [dedicationName, setDedicationName] = useState('');
  const [method, setMethod] = useState('upi');
  const [demoNotice, setDemoNotice] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    pan: '',
    address: '',
  });

  const activeAmount = isCustom ? Number(customValue) || 0 : amount;

  const handleSubmit = (e) => {
    e.preventDefault();
    setDemoNotice(true);
  };

  return (
    <form onSubmit={handleSubmit} className={`glass-card ${compact ? 'p-5' : 'p-6 sm:p-8'}`}>
      <div className="mb-5 flex items-center justify-between gap-2">
        <h2 className="font-display text-xl font-bold text-forest sm:text-2xl">
          {isHi ? 'सहयोग विवरण (डेमो)' : 'Donation Preview (Demo)'}
        </h2>
        <span className="badge-placeholder">No real payment</span>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-1 rounded-2xl bg-forest/8 p-1 sm:gap-1.5">
        {FREQUENCIES.map((freq) => (
          <button
            key={freq}
            type="button"
            onClick={() => setFrequency(freq)}
            className={`rounded-xl px-1 py-2 text-[11px] font-bold transition sm:text-sm ${
              frequency === freq ? 'bg-forest text-cream shadow-sm' : 'text-forest hover:bg-forest/10'
            }`}
          >
            {freq}
          </button>
        ))}
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Select Amount (INR)
        </label>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {AMOUNTS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => {
                setIsCustom(false);
                setAmount(amt);
              }}
              className={`rounded-xl border py-2.5 text-sm font-bold transition ${
                !isCustom && amount === amt
                  ? 'border-marigold bg-marigold text-forest shadow-sm'
                  : 'border-forest/20 bg-cream text-forest hover:border-marigold'
              }`}
            >
              ₹{amt.toLocaleString('en-IN')}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setIsCustom(true)}
            className={`rounded-xl border py-2.5 text-sm font-bold transition ${
              isCustom
                ? 'border-marigold bg-marigold text-forest shadow-sm'
                : 'border-forest/20 bg-cream text-forest hover:border-marigold'
            }`}
          >
            Custom
          </button>
        </div>
        {isCustom && (
          <input
            type="number"
            min={100}
            placeholder="Enter custom amount in ₹"
            value={customValue}
            onChange={(e) => setCustomValue(e.target.value)}
            className="mt-3 w-full rounded-xl border border-forest/20 bg-cream px-4 py-2.5 text-sm text-ink focus:border-leaf focus:outline-none focus:ring-2 focus:ring-marigold/40"
          />
        )}
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Choose Campaign or Health Camp
        </label>
        <select
          value={campaignId}
          onChange={(e) => setCampaignId(e.target.value)}
          className="w-full rounded-xl border border-forest/20 bg-cream px-3.5 py-2.5 text-sm text-ink focus:border-leaf focus:outline-none focus:ring-2 focus:ring-marigold/40"
        >
          <option value="general">General Foundation Corpus — Beej se Oorja</option>
          {campaignsData.map((c) => (
            <option key={c.id} value={c.id}>
              {isHi ? c.titleHi : c.titleEn} (Sample)
            </option>
          ))}
        </select>
      </div>

      <div className="mb-5">
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Optional Dedication
        </label>
        <div className="flex flex-wrap gap-2">
          {['none', 'memory', 'honour'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDedicationType(d)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                dedicationType === d
                  ? 'border-forest bg-forest text-cream'
                  : 'border-forest/20 bg-cream text-forest'
              }`}
            >
              {d === 'none' ? 'None' : d === 'memory' ? 'In memory of' : 'In honour of'}
            </button>
          ))}
        </div>
        {dedicationType !== 'none' && (
          <input
            type="text"
            value={dedicationName}
            onChange={(e) => setDedicationName(e.target.value)}
            placeholder={dedicationType === 'memory' ? 'Name in loving memory' : 'Name to honour'}
            className="mt-2.5 w-full rounded-xl border border-forest/20 bg-cream px-3.5 py-2 text-sm text-ink focus:border-leaf focus:outline-none"
          />
        )}
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-xl border border-forest/20 bg-cream px-3.5 py-2.5 text-sm focus:border-leaf focus:outline-none"
        />
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="rounded-xl border border-forest/20 bg-cream px-3.5 py-2.5 text-sm focus:border-leaf focus:outline-none"
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="rounded-xl border border-forest/20 bg-cream px-3.5 py-2.5 text-sm focus:border-leaf focus:outline-none"
        />
        <input
          type="text"
          placeholder="PAN (optional, for 80G)"
          value={form.pan}
          onChange={(e) => setForm({ ...form, pan: e.target.value.toUpperCase() })}
          className="rounded-xl border border-forest/20 bg-cream px-3.5 py-2.5 text-sm focus:border-leaf focus:outline-none"
        />
        <input
          type="text"
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="rounded-xl border border-forest/20 bg-cream px-3.5 py-2.5 text-sm focus:border-leaf focus:outline-none sm:col-span-2"
        />
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Payment Method (UI Preview)
        </label>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {METHODS.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMethod(m.id)}
                className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-xs font-semibold transition ${
                  method === m.id
                    ? 'border-forest bg-forest text-cream'
                    : 'border-forest/20 bg-cream text-forest hover:bg-forest/5'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {site.fcraEnabled && (
          <div className="mt-3 rounded-xl border border-forest/15 bg-cream p-3 text-xs text-ink-muted">
            International options (PayPal / Stripe) enabled.
          </div>
        )}
      </div>

      <button type="submit" className="btn-donate w-full px-4 py-3 text-xs sm:py-3.5 sm:text-base">
        Demo only. No payment has been taken.
      </button>

      {demoNotice && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-marigold/60 bg-marigold/15 p-3.5 text-xs text-forest sm:text-sm"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
          <p>
            <strong>Demo only. No payment has been taken.</strong> Selection preview: {frequency}, ₹
            {activeAmount.toLocaleString('en-IN')} via {method.toUpperCase()}. No receipt has been generated.
          </p>
        </div>
      )}
    </form>
  );
}
