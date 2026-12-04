# Google Cloud Example Files

These examples are static review material. Augx discovery, search, listing, validation, linking, browsing, and package checks do not execute Terraform, authenticate to Google Cloud, inspect credentials, contact a service, or create resources. No Google account, billable project, `gcloud` CLI, SDK, or cloud credentials are needed to read or link the module.

## Files

- `iam/project-log-writer.tf` grants one named workload service account the predefined Cloud Logging log-writer role on one project. Use it only for an application that writes to the Cloud Logging API directly. It uses the additive Terraform `google_project_iam_member` resource and does not replace the project's other role members.
- `storage/private-object-ingest.tf` creates one Cloud Storage bucket with uniform bucket-level access and public access prevention, then gives one existing service account object-creation access on that bucket. The example uses a dedicated IAM member resource so it does not replace the full bucket policy.

## Assumptions and limits

Both examples leave provider and runtime versions to the consuming project's lockfiles and use ADC instead of embedding credentials. All project, bucket, location, and principal values are required inputs. The bucket name must be globally unique, and the selected location must satisfy the project's residency, availability, and service requirements. The example bucket is protected from Terraform destroy but has no object retention or recovery guarantee.

Uniform bucket-level access disables object and bucket ACL authorization, and public access prevention blocks public principals. Check existing ACL use and organization policy before adapting these settings for an existing bucket. The example does not set up a VPC, private Google access, VPC Service Controls, customer-managed keys, retention, lifecycle, backups, logging sinks, or monitoring. Add and verify those only when needed.

These files are not deployment-ready templates or evidence of an applied policy. Validate them with the exact Terraform and Google provider versions already approved by the consuming project, inspect the plan and effective inherited IAM, and use its normal change review. No Terraform plan, apply, or Google Cloud operation is part of module validation.
