# Security Specification & Target Data Invariants

## 1. Data Invariants
- **Saves:** Each save represents a specific user bookmarking a specific prompt. It must map `userId` exactly to `request.auth.uid`. Field `createdAt` must be `request.time`.
- **Collections:** Users can organize saved prompts into custom lists. A collection can only be created by the owner (`userId` matches `request.auth.uid`), edited by the owner, and deleted by the owner. The name cannot be blank, and sizes of prompt collections must be limited. Field `createdAt` must be `request.time`.
- **History:** This captures a copy history event. Standard user write-only, read-restricted.

## 2. The "Dirty Dozen" Payloads
These payloads attempt to bypass various constraints:
1. Creating a Save document with someone else's `userId`.
2. Spoofing `createdAt` using an arbitrary client timestamp instead of `request.time`.
3. Creating a Save doc where `userId` matches the user, but the document ID is extremely large (Denial of Wallet).
4. Updating a Save doc's `promptId` (immutability check).
5. Setting a Collection's `userId` key to a victim's ID.
6. Triggering standard update of a Collection to alter the `createdAt` timestamp.
7. Creating a Collection with an empty name or a name containing invalid characters.
8. Modifying another user's Collection.
9. Querying all `saves` without filtering by `userId` (Blanket read attempt).
10. Attempting to get another user's single copied prompt from `history`.
11. Attempting to add unnecessary metadata keys into `saves` (Ghost key attack).
12. Attempting to delete someone else's Collection or Save.

## 3. Test Runner Design
A test runner should verify each of these states denies permission. Below are the rules enforcing these policies.
