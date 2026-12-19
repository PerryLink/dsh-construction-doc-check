import { describe, it, expect } from 'vitest';
import { runConstructionDocCheckV2 } from '../src/v2-compliance-v2.js';

describe('dsh-construction-doc-check v2 compliance', () => {
  it('flags missing supervisor sign-off', () => {
    const res = runConstructionDocCheckV2(
      { docId: 'CD-1', text: 'Concealed work record', fields: { supervisorSigned: false } },
      undefined,
      { asOfDate: '2026-06-01' },
    );
    expect(res.passedDeterministicGate).toBe(false);
    expect(res.deterministicFindings[0]?.ruleId).toBe('CONST-SIGNOFF-01');
  });
});
