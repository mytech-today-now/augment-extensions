# Azure Example Files

These examples are static review material. Augx listing, searching, linking, browsing, packaging, and validation do not execute them or connect to Azure. They require no Azure account, credentials, CLI, Bicep CLI, SDK, network access, or additional package.

## Files

- `authorization/workload-blob-reader.role.json` shows an illustrative Azure custom role definition with one Blob data-read permission. Its role GUID, subscription, and resource group are obvious placeholders. Confirm the exact data action, assignable scope, intended role assignment scope, and workload authorization needs against the current Azure RBAC documentation.
- `arm/secure-storage-account.json` is an ARM JSON template for one StorageV2 account. It disables blob public access, shared-key authorization, and public network access, and requires HTTPS with a TLS 1.2 minimum. Its account name and region are required parameters without defaults.

## Assumptions and limits

The role definition grants only the illustrative Blob read data action. It is not an identity, role assignment, or complete application authorization model. The ARM template leaves a managed identity unattached to any workload and creates no private endpoint, private DNS zone, container, role assignment, diagnostic setting, backup policy, lifecycle policy, or recovery configuration. With public network access disabled, provision and verify an approved private connectivity path before any client uses the account.

The template selects `Standard_LRS` only to make the static resource pattern concrete. Choose redundancy and storage features from the workload's availability, durability, residency, recovery, region, and cost requirements. It references the `2026-09-01` storage account API shown in the [Microsoft.Storage resource reference](https://learn.microsoft.com/en-us/azure/templates/microsoft.storage/2026-09-01/storageaccounts). API versions, resource properties, RBAC actions, provider policy, and service capabilities can change. Confirm them against current Microsoft Learn documentation and the target environment before adapting the files.

The repository's focused integration test parses the JSON files and checks for the expected scope and security properties without using Azure tools. That is offline static evidence only. It does not prove ARM deployment validity, authorization effectiveness, network reachability, service behavior, or compliance. No Azure resource should be deployed from these files without the consuming project's normal review and approval.
