import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/call-center-hero.png';
import { publicLeadService } from '../services/api';
import { getAttribution, initTracking } from '../services/tracking';

const metrics = [
  { label: 'Calls monitored', value: '24k' },
  { label: 'Avg. pickup gain', value: '31%' },
  { label: 'SLA coverage', value: '99%' },
];

const features = [
  {
    title: 'Lead assignment',
    description: 'Route every prospect to the right agent with status-aware queues and clean ownership.',
  },
  {
    title: 'Agent performance',
    description: 'Track call volume, conversion, availability, and follow-up quality from one workspace.',
  },
  {
    title: 'Tickets and callbacks',
    description: 'Connect conversations to tickets, dispositions, callback rules, and SLA workflows.',
  },
];

function Website() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    consent: false,
  });
  const [attribution, setAttribution] = useState({});
  const [leadStatus, setLeadStatus] = useState('');

  useEffect(() => {
    initTracking().then(setAttribution);
  }, []);

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const submitLead = async (event) => {
    event.preventDefault();
    if (!formData.consent) {
      setLeadStatus('Please accept consent before submitting.');
      return;
    }

    try {
      const latestAttribution = { ...getAttribution(), ...attribution };
      await publicLeadService.create({
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phoneNumber,
        email: formData.email,
        ...latestAttribution,
        metadata: {
          form: 'website-demo-request',
          submittedAt: new Date().toISOString(),
          aiCallFlow: 'lead.created -> lead.source.attribution -> ai.call.schedule.queue',
        },
      });
      setLeadStatus('Lead captured with source attribution. AI call workflow is queued.');
      setFormData({ firstName: '', lastName: '', phoneNumber: '', email: '', consent: false });
    } catch (error) {
      setLeadStatus('Could not submit the lead. Please check the backend service.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" className="text-lg font-semibold tracking-wide">
            Call Center SaaS
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-slate-200 md:flex">
            <a href="#platform" className="hover:text-white">Platform</a>
            <a href="#operations" className="hover:text-white">Operations</a>
            <a href="#plans" className="hover:text-white">Plans</a>
          </nav>
          <Link
            to="/login"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-slate-100"
          >
            Login
          </Link>
        </div>
      </header>

      <main>
        <section className="relative min-h-[92vh] overflow-hidden">
          <img
            src={heroImage}
            alt="Modern call center operations room with analytics dashboards"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/15" />
          <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl items-center px-6 pb-16 pt-28">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">
                AI-assisted calling platform
              </p>
              <h1 className="text-5xl font-bold leading-tight text-white md:text-6xl">
                Call Center SaaS
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
                Manage agents, leads, tickets, callbacks, analytics, providers, and billing from one focused operations workspace.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/login"
                  className="rounded-md bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300"
                >
                  Launch dashboard
                </Link>
                <a
                  href="#lead-form"
                  className="rounded-md border border-white/30 px-5 py-3 text-sm font-bold text-white hover:border-white"
                >
                  Book demo
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="platform" className="bg-white py-14 text-slate-950">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric.label} className="border-l-4 border-cyan-500 pl-5">
                <p className="text-4xl font-bold">{metric.value}</p>
                <p className="mt-2 text-sm font-medium text-slate-600">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="operations" className="bg-slate-100 py-16 text-slate-950">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold">Built for daily calling operations</h2>
              <p className="mt-4 text-slate-600">
                The product keeps operational work dense and readable, with the core tools a call center team expects close at hand.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {features.map((feature) => (
                <article key={feature.title} className="rounded-lg bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="plans" className="bg-white py-16 text-slate-950">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold">Start with the operating console</h2>
              <p className="mt-3 max-w-2xl text-slate-600">
                Billing plans, analytics, agents, leads, tickets, and settings are available in the app workspace.
              </p>
            </div>
            <Link
              to="/app/billing"
              className="inline-flex w-fit rounded-md bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
            >
              View plans
            </Link>
          </div>
        </section>

        <section id="lead-form" className="bg-slate-950 py-16 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="text-3xl font-bold">Book a tracked demo</h2>
              <p className="mt-4 text-slate-300">
                This form automatically attaches UTM data, short-link data, visitor ID, session ID, referrer, device, and first-touch/last-touch source before creating the lead.
              </p>
              <div className="mt-6 rounded-lg border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
                <p>First touch: {attribution.firstTouchSource || 'direct'}</p>
                <p>Last touch: {attribution.lastTouchSource || 'direct'}</p>
                <p>Session: {attribution.sessionId || 'pending'}</p>
              </div>
            </div>

            <form onSubmit={submitLead} className="rounded-lg bg-white p-6 text-slate-950">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  value={formData.firstName}
                  onChange={(event) => updateField('firstName', event.target.value)}
                  required
                  className="rounded-md border border-slate-300 px-4 py-3"
                  placeholder="First name"
                />
                <input
                  value={formData.lastName}
                  onChange={(event) => updateField('lastName', event.target.value)}
                  required
                  className="rounded-md border border-slate-300 px-4 py-3"
                  placeholder="Last name"
                />
                <input
                  value={formData.phoneNumber}
                  onChange={(event) => updateField('phoneNumber', event.target.value)}
                  required
                  className="rounded-md border border-slate-300 px-4 py-3"
                  placeholder="Phone number"
                />
                <input
                  value={formData.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  type="email"
                  className="rounded-md border border-slate-300 px-4 py-3"
                  placeholder="Email"
                />
              </div>
              <label className="mt-4 flex gap-3 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(event) => updateField('consent', event.target.checked)}
                  className="mt-1"
                />
                I agree to be contacted and understand my campaign/source information will be stored with this lead.
              </label>
              <button className="mt-5 rounded-md bg-cyan-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-400">
                Submit lead
              </button>
              {leadStatus && <p className="mt-4 text-sm text-slate-600">{leadStatus}</p>}
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Website;
