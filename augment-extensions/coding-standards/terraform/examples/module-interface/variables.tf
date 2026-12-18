variable "service_name" {
  description = "Stable name assigned to this service."
  type        = string

  validation {
    condition     = length(trimspace(var.service_name)) > 0
    error_message = "service_name must not be blank."
  }
}

variable "labels" {
  description = "Non-sensitive labels supplied by the caller."
  type        = map(string)
  default     = {}
}
