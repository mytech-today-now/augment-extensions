Future<int> sumPrefix(Stream<int> values, int limit) async {
  if (limit < 0) {
    throw ArgumentError.value(limit, 'limit', 'Must not be negative.');
  }

  var total = 0;
  var count = 0;
  await for (final value in values) {
    total += value;
    count++;
    if (count == limit) break;
  }
  return total;
}

Future<void> main() async {
  final total = await sumPrefix(Stream<int>.fromIterable([2, 3, 5, 7]), 2);
  if (total != 5) {
    throw StateError('Expected the first two values to total 5, got $total.');
  }

  print('First two values total $total.');
}
