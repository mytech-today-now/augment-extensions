package kotlinstandards.examples

sealed class LoadState<out T> {
    object Loading : LoadState<Nothing>()
    data class Ready<T>(val value: T) : LoadState<T>()
    data class Failed(val reason: String) : LoadState<Nothing>()
}

fun <T> describe(state: LoadState<T>): String = when (state) {
    is LoadState.Loading -> "loading"
    is LoadState.Ready -> "ready"
    is LoadState.Failed -> "failed: ${state.reason}"
}

fun main() {
    check(describe(LoadState.Loading) == "loading")
    check(describe(LoadState.Ready("value")) == "ready")
    check(describe(LoadState.Failed("unavailable")) == "failed: unavailable")
}
