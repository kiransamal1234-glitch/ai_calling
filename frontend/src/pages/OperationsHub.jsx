import React, { useEffect, useState } from 'react';
import { auditService } from '../services/api';

const emptyState = {
  meetings: [],
  articles: [],
  documents: [],
  notes: [],
  workflows: [],
  qa: [],
};

const defaultForms = {
  meeting: { title: '', date: '', owner: '' },
  article: { title: '', category: 'Calling Script', content: '' },
  document: { name: '', type: 'PDF', owner: '' },
  note: { subject: '', body: '' },
  workflow: { name: '', trigger: 'Lead Created', action: 'Schedule AI Call' },
  qa: { callId: '', score: '90', notes: '' },
  audit: { action: 'REVIEW', entityType: 'Compliance', entityId: '', changes: '{}' },
};

function OperationsHub() {
  const [data, setData] = useState(emptyState);
  const [forms, setForms] = useState(defaultForms);
  const [auditLogs, setAuditLogs] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('operationsHub');
    if (saved) {
      setData({ ...emptyState, ...JSON.parse(saved) });
    }
    auditService.getAll().then((response) => setAuditLogs(response.data)).catch(() => {});
  }, []);

  const persist = (next) => {
    setData(next);
    localStorage.setItem('operationsHub', JSON.stringify(next));
  };

  const updateForm = (formName, field, value) => {
    setForms((current) => ({
      ...current,
      [formName]: { ...current[formName], [field]: value },
    }));
  };

  const addItem = (collection, formName) => {
    const payload = forms[formName];
    const next = {
      ...data,
      [collection]: [{ id: Date.now(), ...payload, createdAt: new Date().toLocaleString() }, ...data[collection]],
    };
    persist(next);
    setForms((current) => ({ ...current, [formName]: defaultForms[formName] }));
    setMessage('Saved.');
  };

  const removeItem = (collection, id) => {
    persist({ ...data, [collection]: data[collection].filter((item) => item.id !== id) });
  };

  const createAuditLog = async () => {
    const response = await auditService.create({
      action: forms.audit.action,
      entityType: forms.audit.entityType,
      entityId: forms.audit.entityId,
      changes: JSON.parse(forms.audit.changes || '{}'),
      metadata: { source: 'operations-hub' },
    });
    setAuditLogs((current) => [response.data, ...current]);
    setMessage('Audit log recorded.');
  };

  const renderList = (collection, fields) => (
    <div className="mt-4 divide-y">
      {data[collection].map((item) => (
        <div key={item.id} className="py-3 text-sm">
          <div className="flex justify-between gap-3">
            <div>
              {fields.map((field) => (
                <p key={field} className="text-gray-700"><span className="font-medium">{field}:</span> {item[field]}</p>
              ))}
              <p className="text-xs text-gray-500">{item.createdAt}</p>
            </div>
            <button onClick={() => removeItem(collection, item.id)} className="text-red-600">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Operations Hub</h1>
        <p className="mt-2 text-gray-600">Calendar, meetings, knowledge base, documents, notes, workflow automation, QA, and compliance workspaces.</p>
      </div>

      {message && <div className="rounded bg-blue-50 p-4 text-blue-800">{message}</div>}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Calendar & Meetings</h2>
          <div className="mt-4 grid gap-3">
            <input value={forms.meeting.title} onChange={(e) => updateForm('meeting', 'title', e.target.value)} className="rounded border px-3 py-2" placeholder="Meeting title" />
            <input value={forms.meeting.date} onChange={(e) => updateForm('meeting', 'date', e.target.value)} className="rounded border px-3 py-2" type="datetime-local" />
            <input value={forms.meeting.owner} onChange={(e) => updateForm('meeting', 'owner', e.target.value)} className="rounded border px-3 py-2" placeholder="Owner" />
            <button onClick={() => addItem('meetings', 'meeting')} className="rounded bg-blue-600 px-4 py-2 text-white">Add Meeting</button>
          </div>
          {renderList('meetings', ['title', 'date', 'owner'])}
        </section>

        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Knowledge Base</h2>
          <div className="mt-4 grid gap-3">
            <input value={forms.article.title} onChange={(e) => updateForm('article', 'title', e.target.value)} className="rounded border px-3 py-2" placeholder="Article title" />
            <input value={forms.article.category} onChange={(e) => updateForm('article', 'category', e.target.value)} className="rounded border px-3 py-2" placeholder="Category" />
            <textarea value={forms.article.content} onChange={(e) => updateForm('article', 'content', e.target.value)} className="rounded border px-3 py-2" placeholder="Content" />
            <button onClick={() => addItem('articles', 'article')} className="rounded bg-blue-600 px-4 py-2 text-white">Publish Article</button>
          </div>
          {renderList('articles', ['title', 'category', 'content'])}
        </section>

        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">File & Document Management</h2>
          <div className="mt-4 grid gap-3">
            <input value={forms.document.name} onChange={(e) => updateForm('document', 'name', e.target.value)} className="rounded border px-3 py-2" placeholder="Document name" />
            <input value={forms.document.type} onChange={(e) => updateForm('document', 'type', e.target.value)} className="rounded border px-3 py-2" placeholder="Type" />
            <input value={forms.document.owner} onChange={(e) => updateForm('document', 'owner', e.target.value)} className="rounded border px-3 py-2" placeholder="Owner" />
            <button onClick={() => addItem('documents', 'document')} className="rounded bg-blue-600 px-4 py-2 text-white">Add Document</button>
          </div>
          {renderList('documents', ['name', 'type', 'owner'])}
        </section>

        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Internal Notes</h2>
          <div className="mt-4 grid gap-3">
            <input value={forms.note.subject} onChange={(e) => updateForm('note', 'subject', e.target.value)} className="rounded border px-3 py-2" placeholder="Subject" />
            <textarea value={forms.note.body} onChange={(e) => updateForm('note', 'body', e.target.value)} className="rounded border px-3 py-2" placeholder="Note" />
            <button onClick={() => addItem('notes', 'note')} className="rounded bg-blue-600 px-4 py-2 text-white">Save Note</button>
          </div>
          {renderList('notes', ['subject', 'body'])}
        </section>

        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Workflow Automation Builder</h2>
          <div className="mt-4 grid gap-3">
            <input value={forms.workflow.name} onChange={(e) => updateForm('workflow', 'name', e.target.value)} className="rounded border px-3 py-2" placeholder="Workflow name" />
            <input value={forms.workflow.trigger} onChange={(e) => updateForm('workflow', 'trigger', e.target.value)} className="rounded border px-3 py-2" placeholder="Trigger" />
            <input value={forms.workflow.action} onChange={(e) => updateForm('workflow', 'action', e.target.value)} className="rounded border px-3 py-2" placeholder="Action" />
            <button onClick={() => addItem('workflows', 'workflow')} className="rounded bg-blue-600 px-4 py-2 text-white">Create Workflow</button>
          </div>
          {renderList('workflows', ['name', 'trigger', 'action'])}
        </section>

        <section className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-lg font-semibold">Quality Assurance</h2>
          <div className="mt-4 grid gap-3">
            <input value={forms.qa.callId} onChange={(e) => updateForm('qa', 'callId', e.target.value)} className="rounded border px-3 py-2" placeholder="Call ID" />
            <input value={forms.qa.score} onChange={(e) => updateForm('qa', 'score', e.target.value)} className="rounded border px-3 py-2" placeholder="Score" />
            <textarea value={forms.qa.notes} onChange={(e) => updateForm('qa', 'notes', e.target.value)} className="rounded border px-3 py-2" placeholder="QA notes" />
            <button onClick={() => addItem('qa', 'qa')} className="rounded bg-blue-600 px-4 py-2 text-white">Save QA Review</button>
          </div>
          {renderList('qa', ['callId', 'score', 'notes'])}
        </section>

        <section className="rounded-lg bg-white p-6 shadow lg:col-span-2">
          <h2 className="text-lg font-semibold">Audit & Compliance</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            <input value={forms.audit.action} onChange={(e) => updateForm('audit', 'action', e.target.value)} className="rounded border px-3 py-2" placeholder="Action" />
            <input value={forms.audit.entityType} onChange={(e) => updateForm('audit', 'entityType', e.target.value)} className="rounded border px-3 py-2" placeholder="Entity type" />
            <input value={forms.audit.entityId} onChange={(e) => updateForm('audit', 'entityId', e.target.value)} className="rounded border px-3 py-2" placeholder="Entity ID" />
            <button type="button" onClick={createAuditLog} className="rounded bg-blue-600 px-4 py-2 text-white">Record Audit</button>
            <textarea value={forms.audit.changes} onChange={(e) => updateForm('audit', 'changes', e.target.value)} className="rounded border px-3 py-2 md:col-span-4" placeholder='{"field":"value"}' />
          </div>
          <div className="mt-4 divide-y">
            {auditLogs.map((log) => (
              <div key={log.id} className="py-3 text-sm">
                <p className="font-medium text-gray-900">{log.action} · {log.entityType}</p>
                <p className="text-gray-600">{log.entityId || 'No entity'} · {new Date(log.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default OperationsHub;
