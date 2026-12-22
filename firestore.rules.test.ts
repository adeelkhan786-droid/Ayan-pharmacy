// Run against the Firebase Local Emulator with @firebase/rules-unit-testing.
// This file documents the Dirty Dozen security assertions defined in security_spec.md.

export const DIRTY_DOZEN_CASES = [
  { id: 1, label: 'Unauthenticated create /medicines/med1', expected: 'PERMISSION_DENIED' },
  { id: 2, label: 'Non-admin update /medicines/med1 pricePkr to 0', expected: 'PERMISSION_DENIED' },
  { id: 3, label: 'Admin create /medicines/med_bad with shadow field isVerified', expected: 'PERMISSION_DENIED' },
  { id: 4, label: 'User alice get /users/bob PII read', expected: 'PERMISSION_DENIED' },
  { id: 5, label: 'User alice create /users/alice with role admin', expected: 'PERMISSION_DENIED' },
  { id: 6, label: 'User alice update /users/alice changing immutable uid', expected: 'PERMISSION_DENIED' },
  { id: 7, label: 'User alice create /orders/o1 spoofed userId bob', expected: 'PERMISSION_DENIED' },
  { id: 8, label: 'User alice create /orders/o1 skipping to status Completed', expected: 'PERMISSION_DENIED' },
  { id: 9, label: 'User alice unscoped list /orders without userId filter', expected: 'PERMISSION_DENIED' },
  { id: 10, label: 'Unverified token matching admin email deleting /medicines/med1', expected: 'PERMISSION_DENIED' },
  { id: 11, label: 'Attacker ID poisoning with 2000-char /messages doc ID', expected: 'PERMISSION_DENIED' },
  { id: 12, label: 'Visitor list /messages containing customer inquiries', expected: 'PERMISSION_DENIED' },
] as const;
