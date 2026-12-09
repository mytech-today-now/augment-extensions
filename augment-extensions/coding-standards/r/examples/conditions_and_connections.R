new_input_error <- function(message, field) {
  structure(
    list(message = message, call = NULL, field = field),
    class = c("input_error", "error", "condition")
  )
}

parse_positive_amount <- function(value) {
  if (!is.numeric(value) || length(value) != 1L || is.na(value) ||
      !is.finite(value) || value <= 0) {
    stop(new_input_error("amount must be one positive finite number", "amount"))
  }
  as.double(value)
}

read_memory_lines <- function(lines, count = 10L) {
  if (!is.character(lines) || anyNA(lines)) {
    stop("lines must be non-missing character values", call. = FALSE)
  }
  if (!is.numeric(count) || is.complex(count) || length(count) != 1L || is.na(count) ||
      !is.finite(count) || count < 0 || count > .Machine$integer.max ||
      count != floor(count)) {
    stop("count must be one non-negative whole number", call. = FALSE)
  }

  connection <- textConnection(lines)
  on.exit(close(connection), add = TRUE)
  readLines(connection, n = as.integer(count), warn = FALSE)
}

error_result <- tryCatch(
  parse_positive_amount(-1),
  input_error = function(condition) {
    list(message = condition$message, field = condition$field)
  }
)
first_lines <- read_memory_lines(c("first", "second", "third"), count = 2L)
