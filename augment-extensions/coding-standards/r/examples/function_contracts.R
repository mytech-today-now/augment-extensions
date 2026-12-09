new_counter <- function(start = 0) {
  if (!is.numeric(start) || length(start) != 1L || is.na(start) || !is.finite(start)) {
    stop("start must be one finite number", call. = FALSE)
  }

  current <- as.double(start)
  function(step = 1) {
    if (!is.numeric(step) || length(step) != 1L || is.na(step) || !is.finite(step)) {
      stop("step must be one finite number", call. = FALSE)
    }

    current <<- current + step
    current
  }
}

counter <- new_counter(10)
counter_values <- c(counter(), counter(step = 2))
