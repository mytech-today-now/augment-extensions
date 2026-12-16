# Terraform Examples

These examples are static review material for the Terraform Coding Standards module. They use only Terraform language values and declare no external provider, backend, resource, credential, account, customer data, or live endpoint.

## module-interface

This small root configuration shows a typed input, an input validation block, a local normalization, and a structured output. example.tfvars contains non-sensitive placeholder values.

The example is not a production deployment or an approved project baseline. Check Terraform compatibility and naming policy in the consuming project before adapting it. Browsing the files does not run Terraform. Do not run apply, destroy, import, or any operation against configured or remote state as part of reviewing the example.
