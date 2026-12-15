import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-actor-shirabe under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResearchSession = defineObject({
  apiName: "ResearchSession",
  displayName: "Research Session",
  pluralDisplayName: "Research Sessions",
  description: "A bounded, read-only research session initiated by a natural-language query and tracked through the Murakumo inference pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queryText: str(),
    sessionState: str(),
    startedAt: ts(),
    completedAt: ts(),
    bounded: bool(),
    sourceCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRetrievedSource = defineObject({
  apiName: "RetrievedSource",
  displayName: "Retrieved Source",
  pluralDisplayName: "Retrieved Sources",
  description: "A single public-web source document or page retrieved during a research session, with provenance and access metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    contentHash: str(),
    relevanceScore: dbl(),
    isAccessible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationRecord = defineObject({
  apiName: "CitationRecord",
  displayName: "Citation Record",
  pluralDisplayName: "Citation Records",
  description: "A grounded citation linking a specific claim or passage in a synthesis artifact back to a retrieved source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    citedPassage: str(),
    citationAnchor: str(),
    confidenceLevel: dbl(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSynthesisArtifact = defineObject({
  apiName: "SynthesisArtifact",
  displayName: "Synthesis Artifact",
  pluralDisplayName: "Synthesis Artifacts",
  description: "The synthesized answer or report produced by the Murakumo inference engine from multiple retrieved sources and their citations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    synthesizedText: str(),
    citationCount: int(),
    inferenceModel: str(),
    generatedAt: ts(),
    isFinal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPostState = defineObject({
  apiName: "SocialPostState",
  displayName: "Social Post State",
  pluralDisplayName: "Social Post States",
  description: "State machine tracking the lifecycle of a social post derived from a research session, including draft, review, and publication phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    stateMachinePhase: str(),
    transitionCount: int(),
    lastTransitionAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "The governed identity record for the Shirabe actor, including DID, AT Protocol namespace, and Radicle identity mappings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    atProtocolNamespace: str(),
    radicleIdentity: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionSources = defineLink({
  apiName: "sessionSources",
  one: {
    object: objResearchSession,
    metadata: {
      apiName: "sourceRecords",
      displayName: "sourceRecords",
      pluralDisplayName: "sourceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetrievedSource,
    metadata: {
      apiName: "sessionRecord",
      displayName: "sessionRecord",
      pluralDisplayName: "sessionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceCitations = defineLink({
  apiName: "sourceCitations",
  one: {
    object: objRetrievedSource,
    metadata: {
      apiName: "citationRecords",
      displayName: "citationRecords",
      pluralDisplayName: "citationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationRecord,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionSynthesis = defineLink({
  apiName: "sessionSynthesis",
  one: {
    object: objResearchSession,
    metadata: {
      apiName: "synthesisArtifacts",
      displayName: "synthesisArtifacts",
      pluralDisplayName: "synthesisArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSynthesisArtifact,
    metadata: {
      apiName: "sessionRecord",
      displayName: "sessionRecord",
      pluralDisplayName: "sessionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSynthesisSocialPost = defineLink({
  apiName: "synthesisSocialPost",
  one: {
    object: objSynthesisArtifact,
    metadata: {
      apiName: "socialPostStates",
      displayName: "socialPostStates",
      pluralDisplayName: "socialPostStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPostState,
    metadata: {
      apiName: "synthesisArtifact",
      displayName: "synthesisArtifact",
      pluralDisplayName: "synthesisArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorSessionOwnership = defineLink({
  apiName: "actorSessionOwnership",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "ownedSessions",
      displayName: "ownedSessions",
      pluralDisplayName: "ownedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchSession,
    metadata: {
      apiName: "actorRecord",
      displayName: "actorRecord",
      pluralDisplayName: "actorRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateResearchSession = defineCreateObjectAction({
  objectType: objResearchSession,
  apiName: "initiate-research-session",
  displayName: "Initiate Research Session",
  description: "Creates a new bounded research session from a natural-language query, setting initial state to initiated and recording the start timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queryText: reqStr(),
    sessionState: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetrievePublicSource = defineCreateObjectAction({
  objectType: objRetrievedSource,
  apiName: "retrieve-public-source",
  displayName: "Retrieve Public Source",
  description: "Fetches a public-web source document, computes its content hash, and records retrieval metadata including relevance scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    retrievedAt: reqTs(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCitation = defineCreateObjectAction({
  objectType: objCitationRecord,
  apiName: "record-citation",
  displayName: "Record Citation",
  description: "Links a specific passage from a retrieved source to a citation record with positional anchor and confidence scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    citedPassage: reqStr(),
    citationAnchor: reqStr(),
    confidenceLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSynthesizeAnswer = defineCreateObjectAction({
  objectType: objSynthesisArtifact,
  apiName: "synthesize-answer",
  displayName: "Synthesize Answer",
  description: "Generates a synthesized answer artifact from multiple citations and retrieved sources using the Murakumo inference engine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    synthesizedText: reqStr(),
    citationCount: reqInt(),
    inferenceModel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionPostState = defineCreateObjectAction({
  objectType: objSocialPostState,
  apiName: "transition-post-state",
  displayName: "Transition Post State",
  description: "Advances the social post state machine through its lifecycle phases from draft through review to publication or archival.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    stateMachinePhase: reqStr(),
    transitionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterActorIdentity = defineCreateObjectAction({
  objectType: objActorIdentity,
  apiName: "register-actor-identity",
  displayName: "Register Actor Identity",
  description: "Registers or updates the Shirabe actor identity record with DID, AT Protocol namespace, and Radicle identity mappings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    atProtocolNamespace: reqStr(),
    radicleIdentity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
