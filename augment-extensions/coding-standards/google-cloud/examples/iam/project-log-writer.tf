terraform {
  required_providers {
    google = {
      source = "hashicorp/google"
    }
  }
}

variable "project_id" {
  type        = string
  description = "Existing project that owns the workload and receives the logging role grant."
}

variable "workload_service_account_email" {
  type        = string
  description = "Email of the existing workload service account that writes directly to Cloud Logging."
}

provider "google" {
  project = var.project_id
}

resource "google_project_iam_member" "workload_log_writer" {
  project = var.project_id
  role    = "roles/logging.logWriter"
  member  = "serviceAccount:${var.workload_service_account_email}"
}
