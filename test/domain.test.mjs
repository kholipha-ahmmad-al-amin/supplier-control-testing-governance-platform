import { describe, expect, it } from 'vitest';
import { SupplierControlTestingGovernance } from '../domain.mjs';

describe('SupplierControlTestingGovernance', () => {
  it('runs an approved supplier control test through an effective outcome', () => {
    const platform = new SupplierControlTestingGovernance();
    platform.registerControl({ controlId: 'ctrl-001', supplierId: 'sup-001', name: 'Annual insurance evidence review', owner: 'Compliance Lead' });
    platform.scheduleTest({ testId: 'test-001', controlId: 'ctrl-001', method: 'document_review', requestedBy: 'Risk Analyst' });
    platform.approveTest({ testId: 'test-001', approvedBy: 'Control Owner' });
    const result = platform.recordResult({ testId: 'test-001', outcome: 'effective', evidence: 'insurance-certificate-2026.pdf', recordedBy: 'Auditor' });
    expect(result).toMatchObject({ status: 'completed', outcome: 'effective' });
    expect(platform.getControlSummary('ctrl-001')).toMatchObject({ effective: 1, ineffective: 0 });
    expect(platform.getAuditEvents()).toHaveLength(4);
  });
});
