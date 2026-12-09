bootstrap_means <- function(values, repetitions = 100L) {
  if (!is.numeric(values) || length(values) < 1L || anyNA(values) || any(!is.finite(values))) {
    stop("values must contain finite numeric observations", call. = FALSE)
  }
  if (!is.numeric(repetitions) || is.complex(repetitions) || length(repetitions) != 1L ||
      is.na(repetitions) || !is.finite(repetitions) || repetitions < 1 ||
      repetitions > .Machine$integer.max || repetitions != floor(repetitions)) {
    stop("repetitions must be one positive whole number", call. = FALSE)
  }

  replicate(
    as.integer(repetitions),
    mean(values[sample.int(length(values), size = length(values), replace = TRUE)])
  )
}

observations <- c(3, 5, 6, 8, 9)
set.seed(2026)
resampled_means <- bootstrap_means(observations, repetitions = 100L)
resampling_summary <- c(mean = mean(resampled_means), spread = sd(resampled_means))
