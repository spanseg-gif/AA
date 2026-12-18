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
11. **Commercial pricing model:** The Main Admin has not yet selected the charging model or the buyer/seller pricing arrangement. Preserve the alternatives below until the Main Admin makes a final decision.

No irreversible migration or production cutover should occur until the relevant decisions are documented and approved.

## Main Admin pricing and access controls
- The sole Main Admin must control the platform's subscription pricing and access entitlements. This includes setting and changing monthly and yearly subscription rates; creating time-limited promotional offers, including a free month for a defined period; and granting or removing a free-access entitlement for an individual selected user. These controls must be enforced by the backend, not merely hidden or changed in the interface.
- Pricing and entitlement changes should be recorded in an audit history (who changed what, when, and the effective period).
- No Sub-admin or normal user may change platform pricing or grant free access unless the Main Admin later explicitly delegates a narrowly scoped permission.
- A promotion must have clear start/end dates and must not silently become a permanent price change.
- Main Admin pricing controls should be flexible enough to support monthly subscriptions, yearly subscriptions, one-time purchases, temporary promotions and individually granted free access, where applicable to the final approved model. This flexibility is a design requirement, not approval to activate every option.

## Buyer and Seller pricing — explicitly undecided
The Main Admin is still considering these two alternatives:

**Option A — subscription for both roles**
- Fish Fanatic / Buyer access is charged as a monthly subscription.
- Seller access is also charged as a monthly subscription.
- The final price and exact entitlements for each role are not yet decided.

**Option B — one-time Buyer purchase plus monthly Seller subscription**
- Fish Fanatic / Buyer-only access is charged as a once-off purchase.
- Seller access is charged as a monthly subscription.
- If a person has both Buyer and Seller capabilities, the Seller monthly subscription is the applicable billing category; the person should not also be charged the Buyer once-off purchase fee under this proposed option.
- Seller access would include ordinary Fish Fanatic / Buyer features, because the person is using the platform to sell as well as to use its aquarium features.

**Decision status and implementation safeguards**
- Neither Option A nor Option B is approved or selected. Do not describe either as the confirmed pricing rule.
- Do not build or activate billing flows, show selected prices, or classify overlapping Buyer/Seller accounts for charging until the Main Admin confirms the model.
- Keep role capabilities and billing entitlements configurable so the chosen model can be implemented without redesign.
- The Main Admin's free-access and promotion controls must be able to apply according to the final approved policy.
- A Buyer + Seller account must be supported as a possible role combination, but its final billing treatment remains conditional on which option the Main Admin selects.
