# Security Specification — Ayan Medical Store

## 1. Data Invariants
1. A `Medicine` document can only be created, updated, or deleted by a verified store administrator (`isAdmin()`). All prices must be finite non-negative numbers in PKR, and all string fields must respect strict length bounds.
2. A `UserProfile` document (`/users/{userId}`) stores PII (`email`, `phone`, `address`) and is strictly readable only by `isOwner(userId)` or `isAdmin()`. Users cannot assign themselves an `admin` role (`role` is fixed to `'customer'`).
3. An `Order` document (`/orders/{orderId}`) must carry `userId == request.auth.uid` on creation, start with `status == 'WhatsApp Sent'`, and enforce server timestamps. `list` queries are strictly constrained to `resource.data.userId == request.auth.uid || isAdmin()`. Once an order reaches a terminal state (`'Completed'` or `'Cancelled'`), non-admin updates are denied.
4. A `ContactMessage` document (`/messages/{messageId}`) may be created by visitors with strict field allowlists, length limits, `status == 'New'`, and `createdAt == request.time`. Only verified admins can read, list, update status, or delete contact messages.
5. The `/admins/{adminUid}` collection is never writable from the client SDK.
6. Every `allow` rule validates document IDs via `isValidId()` on single-document operations and begins `update` rules with the corresponding `isValid[Entity](incoming())` helper.

## 2. Dirty Dozen Adversarial Payloads
1. Unauthenticated user attempts to create `/medicines/med1`.
2. Non-admin signed-in customer attempts to update price of `/medicines/med1` to `0`.
3. Admin attempts to create `/medicines/med_bad` with a shadow field `{ isVerified: true }`.
4. User `alice` attempts to `get` `/users/bob` to scrape phone/address PII.
5. User `alice` creates `/users/alice` with `{ role: "admin" }` (privilege escalation).
6. User `alice` updates `/users/alice` setting `uid: "bob"` (immutable field hijack).
7. User `alice` creates `/orders/o1` with `userId: "bob"` (identity spoofing).
8. User `alice` creates `/orders/o1` with `status: "Completed"` (state shortcutting).
9. User `alice` runs an unscoped `list` query on `/orders` without filtering `userId`.
10. Attacker sends unverified token with admin email (`email_verified: false`) to delete `/medicines/med1`.
11. Attacker sends a 2KB junk ID `/messages/<2000_chars>` (ID poisoning).
12. Visitor attempts to `list` `/messages` to read other customers' inquiries.

## 3. Master Source of Truth & Relationships
- `/admins/{uid}` + verified bootstrap admin email (`hamza5656561234@gmail.com`) control store administration.
- `/users/{userId}` owns `/orders` via `userId`.
- `/medicines/{medicineId}` is the public read-only catalog for customers and full CRUD for admins.
