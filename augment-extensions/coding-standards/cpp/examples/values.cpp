#include "quantity.hpp"

#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    if (example::Quantity::create(0) || example::Quantity::create(-1) ||
        example::Quantity::create(1001)) {
        std::cerr << "invalid quantity accepted\n";
        return 1;
    }
    std::vector<example::Quantity> quantities;
    for (const int value : {5, 2, 3}) {
        const auto quantity = example::Quantity::create(value);
        if (!quantity) {
            std::cerr << "valid quantity rejected\n";
            return 1;
        }
        quantities.push_back(*quantity);
    }
    std::sort(quantities.begin(), quantities.end(), [](const auto& a, const auto& b) {
        return a.value() < b.value();
    });
    // The fixed three inputs and factory bound make this int sum representable.
    const int total = std::accumulate(quantities.begin(), quantities.end(), 0,
        [](int sum, const auto& quantity) { return sum + quantity.value(); });
    if (quantities.size() != 3 || quantities[0].value() != 2 ||
        quantities[1].value() != 3 || quantities[2].value() != 5 || total != 10) {
        std::cerr << "unexpected sorted values or sum\n";
        return 1;
    }
    std::cout << "quantities=2,3,5 total=" << total << '\n';
    return 0;
}
