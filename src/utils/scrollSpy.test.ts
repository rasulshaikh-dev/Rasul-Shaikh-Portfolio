import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveActiveSection } from './scrollSpy';

const SAMPLE_SECTIONS = [
  { id: 'home', top: 0 },
  { id: 'about', top: 760 },
  { id: 'skills', top: 1400 },
  { id: 'projects', top: 2100 },
  { id: 'education', top: 3200 },
  { id: 'certification', top: 3800 },
  { id: 'contact', top: 4300 },
];

test('resolveActiveSection returns home at top of page', () => {
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 0, 140, 900, 5000), 'home');
});

test('resolveActiveSection tracks scrolled sections accurately', () => {
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 700, 140, 900, 5000), 'about');
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 2000, 140, 900, 5000), 'projects');
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 3700, 140, 900, 5000), 'certification');
});

test('resolveActiveSection selects last section near document bottom', () => {
  assert.equal(resolveActiveSection(SAMPLE_SECTIONS, 4100, 140, 900, 5000), 'contact');
});
