import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { CREDENTIALS } from '../data/credentials';
import { ENGINEERING_DOMAINS } from '../data/domains';
import { ENGINEERING_PROJECTS } from '../data/projects';
import { LAB_COMPONENTS } from '../data/labComponents';
import { validateContactForm } from '../components/sections/ContactSection';

describe('E-CORE Verified Data Integrity', () => {
  it('indexes all 22 verified credentials and every file exists in public/', () => {
    expect(CREDENTIALS).toHaveLength(22);
    for (const item of CREDENTIALS) {
      const cleanRel = item.path.replace(/^\.\//, '');
      const fullPath = resolve(process.cwd(), 'public', cleanRel);
      expect(existsSync(fullPath), `Missing credential file: ${fullPath}`).toBe(true);
    }
  });

  it('defines 6 engineering domains with non-empty verified skills', () => {
    expect(ENGINEERING_DOMAINS).toHaveLength(6);
    for (const domain of ENGINEERING_DOMAINS) {
      expect(domain.verifiedSkills.length).toBeGreaterThan(0);
    }
  });

  it('defines all 11 3D electronics lab components', () => {
    expect(LAB_COMPONENTS).toHaveLength(11);
  });

  it('links every project to valid engineering domains', () => {
    const domainIds = new Set(ENGINEERING_DOMAINS.map((d) => d.id));
    for (const proj of ENGINEERING_PROJECTS) {
      for (const id of proj.relatedDomainIds) {
        expect(domainIds.has(id)).toBe(true);
      }
    }
  });
});

describe('Contact Form Validation', () => {
  it('rejects invalid inputs and accepts valid inputs', () => {
    const bad = validateContactForm('A', 'not-an-email', 'short');
    expect(bad.name).toBeDefined();
    expect(bad.email).toBeDefined();
    expect(bad.message).toBeDefined();

    const good = validateContactForm('Rajeshwari M', 'test@example.com', 'Interested in discussing embedded systems.');
    expect(Object.keys(good)).toHaveLength(0);
  });
});
