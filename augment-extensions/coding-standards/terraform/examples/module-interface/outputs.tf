output "configuration" {
  description = "Normalized configuration values for a caller."
  value = {
    service_name = local.normalized_service_name
    labels       = local.output_labels
  }
}
