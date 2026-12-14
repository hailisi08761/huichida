/**
 * Dirty Dozen Security Assertion Suite for /quotations/{quotationId}
 * Documents expected ALLOW / PERMISSION_DENIED outcomes for all 12 adversarial payloads.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  operation: 'create' | 'update' | 'get' | 'list' | 'delete';
  expected: 'ALLOW' | 'PERMISSION_DENIED';
  reason: string;
}

export const DIRTY_DOZEN_ASSERTIONS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated create',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isSignedIn() && isVerifiedUser() fails when request.auth is null',
  },
  {
    id: 2,
    name: 'Unverified email create',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'request.auth.token.email_verified == true rejects unverified tokens',
  },
  {
    id: 3,
    name: 'Identity spoofing ownerId',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isValidQuotation enforces data.ownerId == request.auth.uid',
  },
  {
    id: 4,
    name: 'Shadow ghost field injection',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'keys().hasOnly(...) rejects any undeclared field',
  },
  {
    id: 5,
    name: 'Document ID poisoning',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'isValidId(quotationId) enforces <= 128 chars and ^[a-zA-Z0-9_\\-]+$',
  },
  {
    id: 6,
    name: 'Client timestamp forgery',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'incoming().createdAt == request.time && incoming().updatedAt == request.time',
  },
  {
    id: 7,
    name: 'Immutable ownerId or createdAt update',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    reason: 'affectedKeys().hasOnly(...) and equality checks lock ownerId and createdAt',
  },
  {
    id: 8,
    name: 'Cross-tenant single document get',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    reason: 'existing().ownerId == request.auth.uid blocks non-owners',
  },
  {
    id: 9,
    name: 'Blanket list query without ownerId filter',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    reason: 'allow list evaluates resource.data.ownerId == request.auth.uid',
  },
  {
    id: 10,
    name: 'Array bloat / string size overflow',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'products.size() <= 20 and explicit .size() bounds on all strings',
  },
  {
    id: 11,
    name: 'Invalid enum value injection',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    reason: 'accountId, language, lastDocType, exportedDocs, and shipping enums strictly validated',
  },
  {
    id: 12,
    name: 'Cross-tenant delete',
    operation: 'delete',
    expected: 'PERMISSION_DENIED',
    reason: 'existing().ownerId == request.auth.uid blocks non-owner deletes',
  },
];
