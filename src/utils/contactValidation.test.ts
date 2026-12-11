import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  formatInquiryForClipboard,
  hasValidationErrors,
  validateContactForm,
} from './contactValidation';

test('validateContactForm catches all empty fields', () => {
  const errors = validateContactForm({
    name: '   ',
    email: '',
    subject: '',
    message: '',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.subject);
  assert.ok(errors.message);
});

test('validateContactForm rejects invalid email and short message', () => {
  const errors = validateContactForm({
    name: 'Priya Sharma',
    email: 'not-an-email',
    subject: 'Frontend Role',
    message: 'Hi there',
  });

  assert.equal(errors.name, undefined);
  assert.equal(errors.subject, undefined);
  assert.equal(errors.email, 'Please enter a valid email address.');
  assert.ok(errors.message?.includes('15 characters'));
});

test('validateContactForm accepts valid input', () => {
  const errors = validateContactForm({
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    subject: 'Junior Frontend Developer Opportunity',
    message: 'Hello Rasul, we liked your portfolio and would like to schedule an introductory call.',
  });

  assert.equal(hasValidationErrors(errors), false);
  assert.deepEqual(errors, {});
});

test('buildMailtoHref creates properly encoded mailto URL', () => {
  const href = buildMailtoHref('rasulshaikh.dev@gmail.com', {
    name: 'Aarav Patel',
    email: 'aarav@company.in',
    subject: 'Interview Invite & Role Details',
    message: 'Would love to connect about an opening in Pune.',
  });

  assert.ok(href.startsWith('mailto:rasulshaikh.dev@gmail.com?subject='));
  assert.ok(href.includes('Interview%20Invite%20%26%20Role%20Details'));
  assert.ok(href.includes('Aarav%20Patel'));
  assert.ok(href.includes('aarav%40company.in'));
});

test('formatInquiryForClipboard structures readable message text', () => {
  const formatted = formatInquiryForClipboard('rasulshaikh.dev@gmail.com', {
    name: 'Aarav Patel',
    email: 'aarav@company.in',
    subject: 'Frontend Opening',
    message: 'Let us connect this week.',
  });

  assert.ok(formatted.includes('To: rasulshaikh.dev@gmail.com'));
  assert.ok(formatted.includes('From: Aarav Patel <aarav@company.in>'));
  assert.ok(formatted.includes('Let us connect this week.'));
});
