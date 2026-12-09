validate_measurements <- function(data) {
  if (!is.data.frame(data)) {
    stop("data must be a data frame", call. = FALSE)
  }

  required <- c("id", "value")
  absent <- setdiff(required, names(data))
  if (length(absent) > 0L) {
    stop(sprintf("missing required columns: %s", paste(absent, collapse = ", ")), call. = FALSE)
  }
  if (!is.character(data$id) || anyNA(data$id) || any(!nzchar(trimws(data$id)))) {
    stop("id must contain non-empty character values", call. = FALSE)
  }
  if (!is.numeric(data$value) || anyNA(data$value) || any(!is.finite(data$value))) {
    stop("value must contain finite numeric values", call. = FALSE)
  }

  cleaned <- data.frame(
    id = trimws(data$id),
    value = as.double(data$value),
    stringsAsFactors = FALSE
  )
  cleaned$total_by_id <- ave(cleaned$value, cleaned$id, FUN = sum)
  cleaned
}

measurements <- data.frame(
  id = c("north", "south", "north"),
  value = c(2, 5, 3),
  stringsAsFactors = FALSE
)
validated_measurements <- validate_measurements(measurements)
