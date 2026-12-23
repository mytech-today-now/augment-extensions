import 'package:material_ui/material_ui.dart';

void main() => runApp(const ContactFormApp());

class ContactFormApp extends StatelessWidget {
  const ContactFormApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Contact Form',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo)),
      home: const ContactFormPage(),
    );
  }
}

class ContactFormPage extends StatefulWidget {
  const ContactFormPage({super.key});

  @override
  State<ContactFormPage> createState() => _ContactFormPageState();
}

class _ContactFormPageState extends State<ContactFormPage> {
  final _formKey = GlobalKey<FormState>();
  String _name = '';
  String _email = '';
  String? _submittedName;

  void _submit() {
    if (!_formKey.currentState!.validate()) return;

    _formKey.currentState!.save();
    setState(() => _submittedName = _name.trim());
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Contact Form')),
      body: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 520),
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: Form(
              key: _formKey,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  TextFormField(
                    key: const Key('name-field'),
                    decoration: const InputDecoration(labelText: 'Name'),
                    textInputAction: TextInputAction.next,
                    validator: (value) => value == null || value.trim().isEmpty
                        ? 'Enter your name.'
                        : null,
                    onSaved: (value) => _name = value ?? '',
                  ),
                  const SizedBox(height: 16),
                  TextFormField(
                    key: const Key('email-field'),
                    decoration: const InputDecoration(labelText: 'Email address'),
                    keyboardType: TextInputType.emailAddress,
                    textInputAction: TextInputAction.done,
                    validator: (value) {
                      final email = value?.trim() ?? '';
                      if (email.isEmpty) return 'Enter your email address.';
                      if (!email.contains('@')) return 'Include an @ in the email address.';
                      return null;
                    },
                    onSaved: (value) => _email = value?.trim() ?? '',
                  ),
                  const SizedBox(height: 24),
                  ElevatedButton(
                    key: const Key('submit-contact'),
                    onPressed: _submit,
                    child: const Text('Submit contact'),
                  ),
                  if (_submittedName != null) ...[
                    const SizedBox(height: 16),
                    Semantics(
                      liveRegion: true,
                      child: Text('Thanks, $_submittedName. Your contact was saved.'),
                    ),
                    Text('Confirmation sent to $_email.'),
                  ],
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
