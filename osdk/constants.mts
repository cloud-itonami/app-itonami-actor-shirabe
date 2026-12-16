export const REPO_FULL_NAME = "cloud-itonami/app-itonami-actor-shirabe" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-shirabe-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.actorshiraberesearch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiActorShirabe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Actor Shirabe Research Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for citation-grounded, read-only public-web research sessions executed by the actor-shirabe actor, covering identity registration, source retrieval, citation tracking, synthesis, and" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "actorShirabeResearchToRepositoryAnchor",
    "fromObject": "ActorIdentity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "actorShirabeResearchToCanonicalParent",
    "fromObject": "ActorIdentity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/actor-shirabe-research-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorIdentity": "entityId",
  "ResearchSession": "entityId",
  "RetrievedSource": "entityId",
  "CitationRecord": "entityId",
  "SynthesisArtifact": "entityId",
  "SocialPostState": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-actor-identity": {
    "objectType": "ActorIdentity",
    "primaryKey": "entityId"
  },
  "initiate-research-session": {
    "objectType": "ResearchSession",
    "primaryKey": "entityId"
  },
  "record-citation": {
    "objectType": "CitationRecord",
    "primaryKey": "entityId"
  },
  "synthesize-answer": {
    "objectType": "SynthesisArtifact",
    "primaryKey": "entityId"
  },
  "transition-post-state": {
    "objectType": "SocialPostState",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
