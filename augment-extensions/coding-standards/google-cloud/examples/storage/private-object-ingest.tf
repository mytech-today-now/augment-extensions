terraform {
  required_providers {
    google = {
      source = "hashicorp/google"
    }
  }
}

variable "project_id" {
  type        = string
  description = "Existing project that owns this workload bucket."
}

variable "bucket_name" {
  type        = string
  description = "Globally unique bucket name approved for this workload."
}

variable "location" {
  type        = string
  description = "Approved Cloud Storage location that meets residency and availability requirements."
}

variable "writer_service_account_email" {
  type        = string
  description = "Email of an existing workload service account that only needs to create objects."
}

provider "google" {
  project = var.project_id
}

resource "google_storage_bucket" "private_ingest" {
  project                     = var.project_id
  name                        = var.bucket_name
  location                    = var.location
  uniform_bucket_level_access = true
  public_access_prevention    = "enforced"
  force_destroy               = false
  labels = {
    purpose = "example-ingest"
  }

  lifecycle {
    prevent_destroy = true
  }
}

resource "google_storage_bucket_iam_member" "workload_object_creator" {
  bucket = google_storage_bucket.private_ingest.name
  role   = "roles/storage.objectCreator"
  member = "serviceAccount:${var.writer_service_account_email}"
}
