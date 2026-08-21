const allowedMethods = new Set(['document_review', 'sampling', 'walkthrough', 'reperformance']);
const allowedOutcomes = new Set(['effective', 'ineffective', 'not_tested']);

export class SupplierControlTestingGovernance {
  constructor() {
    this.controls = new Map();
    this.tests = new Map();
    this.events = [];
  }

  registerControl({ controlId, supplierId, name, owner }) {
    if (!controlId || !supplierId || !name || !owner) throw new Error('controlId, supplierId, name, and owner are required');
    if (this.controls.has(controlId)) throw new Error('control already registered');
    const control = { controlId, supplierId, name, owner, status: 'active' };
    this.controls.set(controlId, control);
    this.#record('control.registered', controlId, { supplierId, owner });
    return { ...control };
  }

  scheduleTest({ testId, controlId, method, requestedBy }) {
    if (!testId || !controlId || !requestedBy) throw new Error('testId, controlId, and requestedBy are required');
    if (!allowedMethods.has(method)) throw new Error('unsupported test method');
    if (!this.controls.has(controlId)) throw new Error('control not found');
    if (this.tests.has(testId)) throw new Error('test already scheduled');
    const test = { testId, controlId, method, requestedBy, status: 'scheduled', outcome: 'not_tested', approvedBy: null, evidence: null };
    this.tests.set(testId, test);
    this.#record('test.scheduled', testId, { controlId, method, requestedBy });
    return { ...test };
  }

  approveTest({ testId, approvedBy }) {
    const test = this.#requireTest(testId);
    if (!approvedBy) throw new Error('approvedBy is required');
    if (test.status !== 'scheduled') throw new Error('only scheduled tests can be approved');
    test.status = 'approved';
    test.approvedBy = approvedBy;
    this.#record('test.approved', testId, { approvedBy });
    return { ...test };
  }

  recordResult({ testId, outcome, evidence, recordedBy }) {
    const test = this.#requireTest(testId);
    if (!allowedOutcomes.has(outcome) || outcome === 'not_tested') throw new Error('a conclusive outcome is required');
    if (!evidence || !recordedBy) throw new Error('evidence and recordedBy are required');
    if (test.status !== 'approved') throw new Error('only approved tests can record results');
    test.status = 'completed';
    test.outcome = outcome;
    test.evidence = evidence;
    test.recordedBy = recordedBy;
    this.#record('test.completed', testId, { outcome, recordedBy });
    return { ...test };
  }

  getControlSummary(controlId) {
    const control = this.controls.get(controlId);
    if (!control) throw new Error('control not found');
    const tests = [...this.tests.values()].filter((test) => test.controlId === controlId);
    return { control: { ...control }, tests: tests.map((test) => ({ ...test })), effective: tests.filter((test) => test.outcome === 'effective').length, ineffective: tests.filter((test) => test.outcome === 'ineffective').length };
  }

  getAuditEvents() {
    return this.events.map((event) => ({ ...event, details: { ...event.details } }));
  }

  #requireTest(testId) {
    const test = this.tests.get(testId);
    if (!test) throw new Error('test not found');
    return test;
  }

  #record(type, entityId, details) {
    this.events.push({ eventId: `evt_${this.events.length + 1}`, type, entityId, details, occurredAt: new Date().toISOString() });
  }
}
