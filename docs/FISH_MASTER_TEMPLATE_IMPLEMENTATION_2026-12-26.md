# Aquarium Adventures — master fish research template implementation

Date: 2026-12-26

## Scope

Apply the user's confirmed 12-section master fish research template to every canonical fish profile in the GitHub application.

## Implemented

- Replaced the previous six-section shared fish checklist with the approved 12-section template:
  1. Fish identification
  2. Physical characteristics
  3. Aquarium size and environment
  4. Water parameters
  5. Substrate and aquarium layout
  6. Feeding and nutrition
  7. Behaviour and temperament
  8. Tankmates and compatibility
  9. Breeding and reproduction
  10. Health and common problems
  11. Special considerations
  12. Overall care assessment
- Kept the template centrally defined so every canonical fish record receives the same complete section and field list.
- Kept unknown research values blank in pending profiles; no species-specific facts are invented to fill gaps.
- Updated the fish detail-page heading and guidance to explain that fields remain until thorough research is complete and may be hidden only when reliable information cannot be found.
- Updated the fish catalogue regression test to require all 12 sections and representative required fields.

## Coverage

The current canonical fish register contains 733 fish listings. The existing catalogue construction maps the shared checklist onto each registered fish record. This change updates that shared template; it does not claim that all 733 fish have completed species-specific research.

## Verification status

- Source changes committed to GitHub main: see commits recorded in this implementation session.
- Automated build, regression tests, deployment and live profile rendering: pending verification.
- Research completion: pending, species by species. Blank fields remain intentionally unfilled until evidence is reviewed.
