package kotlinstandards.examples

import kotlinx.coroutines.async
import kotlinx.coroutines.coroutineScope

suspend fun <A, B> loadBoth(
    loadFirst: suspend () -> A,
    loadSecond: suspend () -> B
): Pair<A, B> = coroutineScope {
    val first = async { loadFirst() }
    val second = async { loadSecond() }
    Pair(first.await(), second.await())
}
