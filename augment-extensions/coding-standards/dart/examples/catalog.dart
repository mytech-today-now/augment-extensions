final class Product {
  const Product({required this.id, required this.name, required this.priceCents});

  final String id;
  final String name;
  final int priceCents;
}

({Product product, bool available}) lookup(Product product, int stock) =>
    (product: product, available: stock > 0);

String describeAvailability(({Product product, bool available}) result) =>
    switch (result) {
      (available: true, product: final product) => '${product.name} is available',
      (available: false, product: final product) => '${product.name} is sold out',
    };

void main() {
  const product = Product(id: 'book-1', name: 'Dart Guide', priceCents: 2400);
  final description = describeAvailability(lookup(product, 3));

  if (description != 'Dart Guide is available') {
    throw StateError('Unexpected availability description: $description');
  }

  print(description);
}
