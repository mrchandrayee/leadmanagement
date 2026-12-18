# Saarathi domain layer

This directory contains integration-ready domain types and deterministic workflow rules for the dealership UI prototype. It is not a persistence layer. Connect these contracts to Laravel endpoints only after reviewing the Jini source and schema.

- types.ts: dealership entity contracts
- permissions.ts: role capability declarations for UI affordances (server enforcement remains mandatory)
- workflow.ts: delivery gate evaluation
- validation.ts: reusable validation primitives
- receipt-number.ts: receipt number format/helper; production sequence must be allocated atomically by the backend
- demo-data.ts: clearly synthetic sample records only
