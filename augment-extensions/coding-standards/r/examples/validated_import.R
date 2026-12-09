read_measurement_text <- function(text) {
  if (!is.character(text) || length(text) != 1L || is.na(text)) {
    stop("text must be one non-missing character value", call. = FALSE)
  }

  connection <- textConnection(text)
  on.exit(close(connection), add = TRUE)

  read.delim(
    connection,
    header = TRUE,
    sep = "\t",
    quote = "\"",
    dec = ".",
    na.strings = c("", "NA"),
    colClasses = c("character", "numeric"),
    check.names = FALSE,
    stringsAsFactors = FALSE
  )
}

sample_text <- "id\tvalue\nalpha\t2.5\nbeta\tNA"
imported_measurements <- read_measurement_text(sample_text)
