#include <charconv>
#include <algorithm>
#include <iostream>
#include <memory>
#include <stdexcept>
#include <string_view>
#include <system_error>

namespace {
struct ReleaseBuffer {
    int& releases;
    void operator()(char* buffer) const noexcept {
        delete[] buffer;
        ++releases;
    }
};

int read_quantity(std::string_view input, int& releases) {
    // Acquire before validating to exercise cleanup during exception unwinding.
    std::unique_ptr<char[], ReleaseBuffer> buffer(new char[32]{}, ReleaseBuffer{releases});
    if (input.empty() || input.size() > 32) throw std::invalid_argument("quantity");
    std::copy(input.begin(), input.end(), buffer.get());
    int quantity = 0;
    const auto parsed = std::from_chars(buffer.get(), buffer.get() + input.size(), quantity);
    if (parsed.ec != std::errc{} || parsed.ptr != buffer.get() + input.size() ||
        quantity < 1 || quantity > 1000) {
        throw std::invalid_argument("quantity");
    }
    return quantity;
}
} // namespace

int main(int argc, char* argv[]) {
    if (argc != 2) {
        std::cerr << "usage: ownership <integer 1..1000>\n";
        return 2;
    }
    int releases = 0;
    try {
        const int quantity = read_quantity(argv[1], releases);
        if (releases != 1) throw std::runtime_error("cleanup count");
        std::cout << "value=" << quantity << " releases=" << releases << '\n';
        return 0;
    } catch (const std::invalid_argument&) {
        if (releases != 1) {
            std::cerr << "rejection did not release exactly once\n";
            return 1;
        }
        std::cout << "rejected releases=" << releases << '\n';
        return 2;
    } catch (const std::exception& error) {
        std::cerr << error.what() << '\n';
        return 1;
    }
}
