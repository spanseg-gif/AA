# Decisions and Open Questions

## Confirmed product decisions
- Aquarium Adventures is a whole-aquarium project, not a shrimp-only product.
- Android / Google Play is first; iPhone follows later.
- Base44 remains the existing application and must not be discarded while the GitHub track is built.
- Common names are the primary labels; scientific names, synonyms and spelling variants must still resolve correctly.
- Research candidates, FishProfile records and completed/published profiles must be counted separately.
- The general compatibility checker must work without a My Aquarium account and explain its reasoning.
- The personalised checker must consider the user's actual aquarium context.
- Marketplace must be completely hidden and inaccessible to ordinary users until deliberately activated; private development may proceed behind server-side feature gates.
- A public GitHub Pages development preview is approved so the user can inspect and test the current build; it is not a production launch.
- Account registration/login is a required future feature, but no authentication UI or public account flow should be exposed until a secure backend and access controls are implemented.

- The project creator is the sole Main Admin initially. The Main Admin appoints and removes Sub-admins and assigns their permissions/instructions. Sub-admin authority is limited to explicitly granted permissions; it cannot include changing the Main Admin, self-promoting, appointing other admins, overriding the Main Admin, or activating Marketplace unless the Main Admin explicitly changes the policy later. The permission model must support granting broader or narrower responsibilities to individual Sub-admins in future, without requiring a redesign.
- Normal-user account types include **Fish Fanatic / Buyer** and **Seller**. These are distinct user roles within the normal-user level, not administrator roles. Seller functionality and Marketplace access must remain unavailable while Marketplace is disabled; defining a Seller role does not make Marketplace visible or active. The account/permission design should allow a person to be authorised for buyer and seller capabilities without granting administrative privileges.
- Plants and snails tabs were reported empty and are known work items.
- Mobile-first compact navigation is preferred.
- The homepage has exactly five primary selections: Fresh Water, Marine Water, Brackish Water, Chemistry and Food.
- Water type is the first level of organism discovery; selecting it reveals organism categories, then subcategories.
- The public Compatibility Checker is globally accessible and usable without My Aquarium; a separate personalised checker belongs inside each tank.

## Current technical choices
- React + TypeScript + Vite for the first GitHub client scaffold.
- These choices do not settle the final backend, database or native packaging.

## Open decisions requiring evidence or user approval
1. **Backend:** Can Base44 remain the backend/API for the GitHub client, or should a separate backend be introduced? Inspect Base44 export/API/auth options first.
2. **Database:** Evaluate existing Base44 schema and migration needs before selecting a replacement. Supabase is only a candidate.
3. **Authentication:** Determine whether existing Base44 accounts can be retained and securely shared across clients.
4. **Mobile packaging:** Compare PWA and Capacitor/native Android requirements, push notifications, camera/photo workflows and offline needs.
5. **Offline access:** Decide what species content and aquarium data should be available without a network.
6. **Species data licence:** Confirm rights and attribution requirements for each data and image source.
7. **Catalogue scope:** Define initial launch coverage and content review standards without losing the larger research backlog.
8. **Compatibility evidence model:** Agree risk categories and how uncertainty/conflicting studies are displayed.
9. **Marketplace activation:** Define authorised roles, backend enforcement and release approval.
10. **Brand assets:** Confirm which existing Base44 assets can be reused and their source files/licences.

No irreversible migration or production cutover should occur until the relevant decisions are documented and approved.

- The sole Main Admin must control the platform's subscription pricing and access entitlements. This includes setting and changing monthly and yearly subscription rates; creating time-limited promotional offers, including a free month for a defined period; and granting or removing a free-access entitlement for an individual selected user. These controls must be enforced by the backend, not merely hidden or changed in the interface. Pricing and entitlement changes should be recorded in an audit history (who changed what, when, and the effective period). No Sub-admin or normal user may change platform pricing or grant free access unless the Main Admin later explicitly delegates a narrowly scoped permission. A promotion must have clear start/end dates and must not silently become a permanent price change.

- The Main Admin pricing controls must include a clear switch/selector for the platform's charging model: recurring monthly subscription pricing versus a one-time purchase price. The user has not yet decided which model Aquarium Adventures will use. This is an open commercial decision, not a selected or active billing model. The system design should support configuring either model without committing to one now; do not activate billing, display a chosen price, or assume yearly billing remains part of the final offer until the Main Admin confirms the pricing model and options.

- **Proposed role-based pricing model (not yet approved):** Fish Fanatic / Buyer access may be offered as a one-time app purchase for everyday personal use, while Seller access may use a recurring monthly subscription. This is a possible commercial model to design for, not a final pricing decision. Keep buyer and seller entitlements separately configurable so the Main Admin can later choose one-time, monthly, yearly, promotional or free access per role/capability as appropriate. Do not assume a buyer purchase grants seller tools, or that a seller subscription is required for ordinary aquarium use. Final prices, exact entitlements, and how billing works for a person who has both Buyer and Seller capabilities remain undecided and require Main Admin approval.

- **Buyer + Seller pricing clarification:** If one person has both Fish Fanatic / Buyer and Seller capabilities, the Buyer once-off purchase does not replace or waive the Seller monthly subscription. They must pay the applicable Seller monthly subscription to use Seller/Marketplace functionality, even if they have already purchased Buyer access. Keep Buyer and Seller entitlements distinct and enforce Seller subscription status for Seller features. The Main Admin may still grant an explicit free entitlement or promotion under the pricing controls already specified. This clarifies the proposed pricing model; exact prices and final billing details remain undecided.

- **Seller pricing takes precedence when roles overlap:** If an account has Seller capability, its pricing classification is Seller, even when the person also uses Fish Fanatic / Buyer features. The account pays the Seller subscription and is not additionally charged the Buyer once-off purchase price. Seller access includes the ability to use ordinary Fish Fanatic / Buyer features; the person is treated as a Seller for billing because they use the platform to sell. A person with Buyer capability only remains on the Buyer once-off purchase model. The Main Admin's explicit free-access and promotional controls still apply. Exact prices and final billing implementation remain undecided.
