import React, { useEffect, useState } from 'react';
import { agentWorkspaceService, ticketsService } from '../services/api';

const dispositionOptions = [
  { value: 'callback_required', label: 'Callback required' },
  { value: 'interested', label: 'Interested' },
  { value: 'appointment_booked', label: 'Appointment booked' },
  { value: 'converted', label: 'Converted' },
  { value: 'not_interested', label: 'Not interested' },
];

function AgentWorkspace() {
  const [queue, setQueue] = useState([]);
  const [communicated, setCommunicated] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [activeLeadId, setActiveLeadId] = useState('');
  const [drafts, setDrafts] = useState({});
  const [notes, setNotes] = useState({});
  const [dispositions, setDispositions] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const loadWorkspace = async () => {
    setLoading(true);
    try {
      const [queueResponse, communicatedResponse, ticketResponse] = await Promise.all([
        agentWorkspaceService.getQueue(),
        agentWorkspaceService.getCommunicated(),
        ticketsService.getAll(null, 'open'),
      ]);
      const incomingQueue = queueResponse.data || [];
      setQueue(incomingQueue);
      setCommunicated(communicatedResponse.data || []);
      setTickets(ticketResponse.data || []);
      setActiveLeadId((current) => current || incomingQueue[0]?.id || '');

      const nextDrafts = {};
      const nextDispositions = {};
      incomingQueue.forEach((lead) => {
        nextDrafts[lead.id] = lead.emailDraft || '';
        nextDispositions[lead.id] = lead.autoDisposition || 'callback_required';
      });
      setDrafts((current) => ({ ...nextDrafts, ...current }));
      setDispositions((current) => ({ ...nextDispositions, ...current }));
      setMessage('');
    } catch (error) {
      setMessage('Could not load the agent workspace. Check the backend service.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkspace();
  }, []);

  const activeLead = queue.find((lead) => lead.id === activeLeadId) || queue[0];

  const updateField = (setter, leadId, value) => {
    setter((current) => ({ ...current, [leadId]: value }));
  };

  const submitLead = async (lead) => {
    try {
      const response = await agentWorkspaceService.submitLead(lead.id, {
        disposition: dispositions[lead.id] || lead.autoDisposition || 'callback_required',
        notes: notes[lead.id] || '',
        emailDraft: drafts[lead.id] || lead.emailDraft || '',
      });
      setQueue((current) => current.filter((item) => item.id !== lead.id));
      setCommunicated((current) => [response.data, ...current]);
      setActiveLeadId((current) => {
        if (current !== lead.id) return current;
        const remaining = queue.filter((item) => item.id !== lead.id);
        return remaining[0]?.id || '';
      });
      setMessage(`${lead.firstName} ${lead.lastName} submitted and moved to communicated leads.`);
    } catch (error) {
      setMessage('Could not submit this lead. Please try again.');
    }
  };

  const resolveTicket = async (ticket) => {
    await ticketsService.update(ticket.id, {
      status: 'resolved',
      resolutionNotes: 'Resolved from agent workspace.',
    });
    setTickets((current) => current.filter((item) => item.id !== ticket.id));
    setMessage(`Ticket ${ticket.ticketNumber} resolved.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agent Workspace</h1>
          <p className="mt-2 text-gray-600">
            AI-called leads arrive here with recording, transcript, summary, disposition, and draft email ready for review.
          </p>
        </div>
        <button
          onClick={loadWorkspace}
          className="w-fit rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Refresh
        </button>
      </div>

      {message && <div className="rounded-lg bg-blue-50 p-4 text-blue-800">{message}</div>}

      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <section className="rounded-lg bg-white p-5 shadow">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">AI Call Queue</h2>
            <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800">
              {queue.length} active
            </span>
          </div>

          <div className="mt-4 divide-y">
            {queue.map((lead) => (
              <button
                key={lead.id}
                onClick={() => setActiveLeadId(lead.id)}
                className={`block w-full py-4 text-left ${activeLead?.id === lead.id ? 'bg-slate-50' : ''}`}
              >
                <div className="flex items-start justify-between gap-4 px-3">
                  <div>
                    <p className="font-semibold text-gray-900">{lead.firstName} {lead.lastName}</p>
                    <p className="mt-1 text-sm text-gray-600">{lead.phoneNumber} · {lead.source || 'website'}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {lead.utmCampaign || lead.firstTouchSource || 'Direct landing page'}
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                    Review
                  </span>
                </div>
              </button>
            ))}
            {!loading && queue.length === 0 && (
              <p className="py-8 text-sm text-gray-500">No AI-called leads waiting for review.</p>
            )}
            {loading && <p className="py-8 text-sm text-gray-500">Loading workspace...</p>}
          </div>
        </section>

        <section className="rounded-lg bg-white p-5 shadow">
          <h2 className="text-lg font-semibold text-gray-900">Call Review</h2>
          {activeLead ? (
            <div className="mt-4 space-y-5">
              <div className="grid gap-3 md:grid-cols-4">
                <Metric label="AI status" value={activeLead.aiCallStatus || 'ready'} />
                <Metric label="Duration" value={`${activeLead.callDuration || 0}s`} />
                <Metric label="Sentiment" value={`${Math.round((activeLead.callSentiment || 0) * 100)}%`} />
                <Metric label="Agent" value={activeLead.assignedAgent ? `${activeLead.assignedAgent.firstName} ${activeLead.assignedAgent.lastName}` : 'Assigned'} />
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">AI Summary</h3>
                <p className="mt-2 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-gray-700">
                  {activeLead.aiSummary || 'No AI summary available yet.'}
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Transcript</h3>
                  <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap rounded-md border border-slate-200 bg-slate-950 p-4 text-sm leading-6 text-slate-100">
                    {activeLead.latestRecording?.transcription || activeLead.transcript || 'Transcript pending.'}
                  </pre>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">Recording</h3>
                    <p className="mt-2 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-gray-700">
                      {activeLead.latestRecording?.recordingUrl || activeLead.recordingUrl || 'Recording URL pending'}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold uppercase tracking-wide text-gray-500">Final disposition</label>
                    <select
                      value={dispositions[activeLead.id] || activeLead.autoDisposition || 'callback_required'}
                      onChange={(event) => updateField(setDispositions, activeLead.id, event.target.value)}
                      className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                    >
                      {dispositionOptions.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold uppercase tracking-wide text-gray-500">Agent notes</label>
                    <textarea
                      value={notes[activeLead.id] || ''}
                      onChange={(event) => updateField(setNotes, activeLead.id, event.target.value)}
                      className="mt-2 min-h-[96px] w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                      placeholder="Add outcome notes before submitting"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold uppercase tracking-wide text-gray-500">Draft follow-up email</label>
                <textarea
                  value={drafts[activeLead.id] || activeLead.emailDraft || ''}
                  onChange={(event) => updateField(setDrafts, activeLead.id, event.target.value)}
                  className="mt-2 min-h-[180px] w-full rounded-md border border-slate-300 px-3 py-2 text-sm leading-6"
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => submitLead(activeLead)}
                  className="rounded-md bg-green-600 px-5 py-3 text-sm font-bold text-white hover:bg-green-700"
                >
                  Submit disposition
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-8 text-sm text-gray-500">Create a landing-page lead to see the AI call handoff here.</p>
          )}
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg bg-white p-5 shadow">
          <h2 className="text-lg font-semibold text-gray-900">Communicated Leads</h2>
          <div className="mt-4 divide-y">
            {communicated.map((lead) => (
              <div key={lead.id} className="py-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-gray-900">{lead.firstName} {lead.lastName}</p>
                    <p className="mt-1 text-sm text-gray-600">{lead.phoneNumber} · {lead.autoDisposition || lead.status}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Submitted {lead.submittedAt ? new Date(lead.submittedAt).toLocaleString() : 'recently'}
                    </p>
                  </div>
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800">
                    Done
                  </span>
                </div>
              </div>
            ))}
            {communicated.length === 0 && <p className="py-6 text-sm text-gray-500">No submitted leads yet.</p>}
          </div>
        </section>

        <section className="rounded-lg bg-white p-5 shadow">
          <h2 className="text-lg font-semibold text-gray-900">Open Follow-up Tickets</h2>
          <div className="mt-4 divide-y">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="font-medium text-gray-900">{ticket.subject}</p>
                  <p className="text-sm text-gray-600">{ticket.ticketNumber} · {ticket.priority}</p>
                </div>
                <button
                  onClick={() => resolveTicket(ticket)}
                  className="rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Resolve
                </button>
              </div>
            ))}
            {tickets.length === 0 && <p className="py-6 text-sm text-gray-500">No open follow-up tickets.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-2 truncate text-sm font-bold text-slate-900">{value}</p>
    </div>
  );
}

export default AgentWorkspace;
