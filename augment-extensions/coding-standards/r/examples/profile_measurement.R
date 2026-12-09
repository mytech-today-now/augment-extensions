measure_mean <- function(values, repetitions = 20L) {
  if (!is.numeric(values) || is.complex(values) || length(values) < 1L ||
      anyNA(values) || any(!is.finite(values))) {
    stop("values must be a non-empty finite numeric vector without missing values", call. = FALSE)
  }
  if (!is.numeric(repetitions) || is.complex(repetitions) || length(repetitions) != 1L ||
      is.na(repetitions) || !is.finite(repetitions) || repetitions < 1 ||
      repetitions > .Machine$integer.max || repetitions != floor(repetitions)) {
    stop("repetitions must be one positive whole number", call. = FALSE)
  }

  elapsed <- system.time({
    for (iteration in seq_len(as.integer(repetitions))) {
      result <- mean(values)
    }
  })[["elapsed"]]

  list(value = result, elapsed_seconds = unname(elapsed), repetitions = as.integer(repetitions))
}

measurement <- measure_mean(seq_len(10000L))
