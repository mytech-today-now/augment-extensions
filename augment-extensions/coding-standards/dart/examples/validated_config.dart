import 'dart:convert';

final class RuntimeSettings {
  const RuntimeSettings({required this.environment, required this.timeoutMs});

  final String environment;
  final int timeoutMs;
}

RuntimeSettings parseSettings(String source) {
  final Object? decoded = jsonDecode(source);
  if (decoded is! Map<String, dynamic>) {
    throw const FormatException('Settings must be a JSON object.');
  }

  final Object? environment = decoded['environment'];
  final Object? timeoutMs = decoded['timeoutMs'];
  if (environment is! String || environment.trim().isEmpty) {
    throw const FormatException('environment must be a non-empty string.');
  }
  if (timeoutMs is! int || timeoutMs < 1 || timeoutMs > 60000) {
    throw const FormatException('timeoutMs must be between 1 and 60000.');
  }

  return RuntimeSettings(environment: environment.trim(), timeoutMs: timeoutMs);
}

void main() {
  const source = '{"environment":"local","timeoutMs":2500}';
  final settings = parseSettings(source);

  if (settings.environment != 'local' || settings.timeoutMs != 2500) {
    throw StateError('Parsed settings did not match the supplied JSON.');
  }

  print('${settings.environment}: ${settings.timeoutMs} ms');
}
