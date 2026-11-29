#ifndef AUGX_EXAMPLE_QUANTITY_HPP
#define AUGX_EXAMPLE_QUANTITY_HPP

#include <optional>

namespace example {
class Quantity {
public:
    static std::optional<Quantity> create(int value) noexcept {
        if (value < 1 || value > 1000) return std::nullopt;
        return Quantity(value);
    }
    int value() const noexcept { return value_; }

private:
    explicit Quantity(int value) noexcept : value_(value) {}
    int value_;
};
} // namespace example

#endif
