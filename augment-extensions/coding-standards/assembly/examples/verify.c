#include <stddef.h>
#include <stdint.h>
#include <string.h>

uint64_t sum_u64(const uint64_t *values, size_t count);
void *copy_bytes(void *destination, const void *source, size_t count);

int main(void) {
    const uint64_t values[] = {2, 40, 7};
    if (sum_u64(values, 3) != 49) {
        return 1;
    }

    if (sum_u64(NULL, 0) != 0) {
        return 2;
    }

    const uint64_t wrapping[] = {UINT64_MAX, 1};
    if (sum_u64(wrapping, 2) != 0) {
        return 3;
    }

    const uint8_t source[] = {0, 1, 0x7f, 0x80, 0xff};
    uint8_t destination[sizeof(source)] = {0};
    if (copy_bytes(destination, source, sizeof(source)) != destination) {
        return 4;
    }
    if (memcmp(destination, source, sizeof(source)) != 0) {
        return 5;
    }

    if (copy_bytes(NULL, NULL, 0) != NULL) {
        return 6;
    }

    return 0;
}
