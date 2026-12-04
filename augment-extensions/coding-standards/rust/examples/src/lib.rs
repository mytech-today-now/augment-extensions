use std::collections::HashMap;
use std::error::Error;
use std::fmt;

#[derive(Debug, Default)]
pub struct Inventory {
    stock: HashMap<String, u32>,
}

#[derive(Debug, PartialEq, Eq)]
pub enum InventoryError {
    EmptySku,
    ZeroQuantity,
    UnknownSku(String),
    InsufficientStock {
        sku: String,
        requested: u32,
        available: u32,
    },
    QuantityOverflow {
        sku: String,
    },
}

impl fmt::Display for InventoryError {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::EmptySku => write!(formatter, "SKU must not be empty"),
            Self::ZeroQuantity => write!(formatter, "quantity must be greater than zero"),
            Self::UnknownSku(sku) => write!(formatter, "unknown SKU: {sku}"),
            Self::InsufficientStock {
                sku,
                requested,
                available,
            } => write!(
                formatter,
                "cannot reserve {requested} units of {sku}; only {available} are available"
            ),
            Self::QuantityOverflow { sku } => {
                write!(formatter, "stock total overflow for SKU: {sku}")
            }
        }
    }
}

impl Error for InventoryError {}

impl Inventory {
    pub fn receive(&mut self, sku: impl Into<String>, quantity: u32) -> Result<(), InventoryError> {
        let sku = sku.into();
        if sku.trim().is_empty() {
            return Err(InventoryError::EmptySku);
        }
        if quantity == 0 {
            return Err(InventoryError::ZeroQuantity);
        }

        let current = self.stock.get(sku.as_str()).copied().unwrap_or(0);
        let total = current
            .checked_add(quantity)
            .ok_or_else(|| InventoryError::QuantityOverflow { sku: sku.clone() })?;
        self.stock.insert(sku, total);
        Ok(())
    }

    pub fn reserve(&mut self, sku: &str, quantity: u32) -> Result<(), InventoryError> {
        if quantity == 0 {
            return Err(InventoryError::ZeroQuantity);
        }

        let available = self
            .stock
            .get(sku)
            .copied()
            .ok_or_else(|| InventoryError::UnknownSku(sku.to_owned()))?;
        if quantity > available {
            return Err(InventoryError::InsufficientStock {
                sku: sku.to_owned(),
                requested: quantity,
                available,
            });
        }

        let remaining = available - quantity;
        if remaining == 0 {
            self.stock.remove(sku);
        } else {
            self.stock.insert(sku.to_owned(), remaining);
        }
        Ok(())
    }

    pub fn available(&self, sku: &str) -> Option<u32> {
        self.stock.get(sku).copied()
    }
}

#[cfg(test)]
mod tests {
    use super::{Inventory, InventoryError};

    #[test]
    fn receive_and_reserve_update_available_stock() {
        let mut inventory = Inventory::default();

        inventory.receive("item-1", 8).expect("valid receipt");
        inventory.reserve("item-1", 3).expect("available stock");

        assert_eq!(inventory.available("item-1"), Some(5));
    }

    #[test]
    fn rejects_empty_skus_and_zero_quantities() {
        let mut inventory = Inventory::default();

        assert_eq!(inventory.receive("  ", 1), Err(InventoryError::EmptySku));
        assert_eq!(
            inventory.receive("item-1", 0),
            Err(InventoryError::ZeroQuantity)
        );
        assert_eq!(
            inventory.reserve("item-1", 0),
            Err(InventoryError::ZeroQuantity)
        );
    }

    #[test]
    fn reports_unknown_and_insufficient_stock() {
        let mut inventory = Inventory::default();

        assert_eq!(
            inventory.reserve("missing", 1),
            Err(InventoryError::UnknownSku("missing".to_owned()))
        );
        inventory.receive("item-1", 2).expect("valid receipt");
        assert_eq!(
            inventory.reserve("item-1", 3),
            Err(InventoryError::InsufficientStock {
                sku: "item-1".to_owned(),
                requested: 3,
                available: 2,
            })
        );
    }

    #[test]
    fn checked_add_reports_quantity_overflow_without_mutating_stock() {
        let mut inventory = Inventory::default();
        inventory
            .receive("item-1", u32::MAX)
            .expect("first receipt fits");

        assert_eq!(
            inventory.receive("item-1", 1),
            Err(InventoryError::QuantityOverflow {
                sku: "item-1".to_owned(),
            })
        );
        assert_eq!(inventory.available("item-1"), Some(u32::MAX));
    }
}
