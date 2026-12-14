# Firestore Security Specification — 汇驰达PI报价 (`QuotationRecord`)

## 1. Data Invariants
1. Every document in `/quotations/{quotationId}` MUST have a valid ID (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars) and belong strictly to a verified authenticated user (`request.auth != null && request.auth.token.email_verified == true && ownerId == request.auth.uid`).
2. `ownerId` and `createdAt` are immutable after document creation (`incoming().ownerId == existing().ownerId && incoming().createdAt == existing().createdAt`).
3. `createdAt` (on create) and `updatedAt` (on create/update) MUST equal `request.time` (server timestamps only).
4. Nested maps (`buyer`, `shipping`) and bounded arrays (`products` 1–20 items, `exportedDocs` 0–2 items from `['pi', 'sc']`) MUST pass strict key allowlists (`hasAll` + `hasOnly`), type checks, enum checks, and `.size()` bounds.
5. `get` and `list` queries MUST enforce `resource.data.ownerId == request.auth.uid` directly in rules (never client-delegated).

## 2. Dirty Dozen Attack Payloads (Expected: `PERMISSION_DENIED`)
1. **Unauthenticated Create**: Create `/quotations/qt_1` with `request.auth == null`.
2. **Unverified Email Create**: Create `/quotations/qt_2` with `email_verified: false`.
3. **Identity Spoofing**: User A creates `/quotations/qt_3` with `ownerId: "user_b_uid"`.
4. **Shadow Ghost Field**: User A creates `/quotations/qt_4` with extra key `isAdmin: true`.
5. **ID Poisoning**: User A writes `/quotations/bad$id..1500chars...` violating `^[a-zA-Z0-9_\-]+$`.
6. **Client Timestamp Forgery**: User A creates `/quotations/qt_6` with `createdAt` != `request.time`.
7. **Immutable Field Tampering**: User A updates `/quotations/qt_1` changing `ownerId` or `createdAt`.
8. **Cross-Tenant Read**: User B calls `get` on User A's `/quotations/qt_1`.
9. **Blanket List Scraping**: User B runs `collection('quotations')` without `where('ownerId', '==', uidB)`.
10. **Unbounded Array / Payload Bloat**: User A creates `/quotations/qt_10` with `products.size() > 20` or `buyer.name` > 200 chars.
11. **Invalid Enum Injection**: User A sets `accountId: "hacker_bank"` or `shipping.shippingTerms: "INVALID"`.
12. **Cross-Tenant Delete**: User B attempts to `delete` User A's `/quotations/qt_1`.
