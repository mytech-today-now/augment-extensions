terraform {
  required_version = ">= 1.0.0"
}

locals {
  normalized_service_name = lower(trimspace(var.service_name))
  output_labels           = var.labels
}
