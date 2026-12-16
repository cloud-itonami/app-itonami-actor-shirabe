<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-actor-shirabe — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-shirabe-v1`
- **Display Name**: Actor Shirabe Research Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `actorShirabeResearchToRepositoryAnchor` -> `gov.RepositoryAnchor`, `actorShirabeResearchToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorIdentity` (PK: `entityId`) — DID-based identity record for the actor-shirabe actor, binding compatibility identifiers (did:web, AT Protocol, Radicle) to a governed executable role.
- `ResearchSession` (PK: `entityId`) — A bounded, read-only public-web research session initiated by the actor to answer a natural-language question.
- `RetrievedSource` (PK: `entityId`) — A public-web source retrieved during a research session, with metadata about the retrieval and content.
- `CitationRecord` (PK: `entityId`) — A citation linking a retrieved source to a research session, ensuring traceability of claims to public sources.
- `SynthesisArtifact` (PK: `entityId`) — The synthesized answer produced by the actor from cited sources within a research session.
- `SocialPostState` (PK: `entityId`) — State machine record for a social post derived from a synthesis artifact, tracking lifecycle transitions.
