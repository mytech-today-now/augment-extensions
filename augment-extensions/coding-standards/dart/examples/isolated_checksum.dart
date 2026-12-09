import 'dart:isolate';

int checksum(List<int> values) => values.fold(0, (total, value) => total + value);

Future<void> main() async {
  final values = List<int>.unmodifiable([3, 1, 4, 1, 5]);
  final result = await Isolate.run(() => checksum(values));

  if (result != 14) {
    throw StateError('Expected checksum 14, got $result.');
  }

  print('Checksum: $result');
}
