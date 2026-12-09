package kotlinstandards.examples

import java.io.BufferedReader
import java.io.StringReader

fun readFirstLine(reader: BufferedReader): String? = reader.use { input ->
    input.readLine()
}

fun main() {
    check(readFirstLine(BufferedReader(StringReader("local sample"))) == "local sample")
    check(readFirstLine(BufferedReader(StringReader(""))) == null)
}
