# Spec Delta

## ADDED Requirements

### Requirement: MCP configuration mutations serialize on current contents

The CLI MUST serialize add and remove operations for each `.augment/mcp/servers.json` from read and validation through save. Each successful operation MUST read and mutate the latest valid document. A lock timeout MUST fail without changing the document and MUST identify its path and safe lock-recovery steps without exposing configuration data or raw exceptions.

#### Scenario: Preserve independent concurrent additions
- **WHEN** separate CLI processes add distinct servers to the same valid MCP configuration concurrently
- **THEN** both servers are present in the resulting document and unrelated configuration remains intact

#### Scenario: Keep a concurrent removal effective
- **WHEN** one CLI process removes a configured server while another process adds an unrelated server
- **THEN** the removed server remains absent and the unrelated addition is present

#### Scenario: Fail safely when the configuration lock is unavailable
- **WHEN** an MCP mutation cannot acquire the configuration lock before its bounded timeout
- **THEN** it leaves the configuration unchanged and reports the affected configuration and lock paths with safe recovery guidance, without exposing configuration values or raw exceptions
