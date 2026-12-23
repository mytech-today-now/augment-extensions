import 'package:flutter_test/flutter_test.dart';

import '../lib/validated_contact_form.dart';

void main() {
  testWidgets('labels the submit action, validates input, and confirms success', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(const ContactFormApp());

    expect(
      tester.getSemantics(find.byKey(const Key('submit-contact'))),
      matchesSemantics(
        label: 'Submit contact',
        isButton: true,
        hasEnabledState: true,
        isEnabled: true,
        hasTapAction: true,
      ),
    );

    await tester.tap(find.byKey(const Key('submit-contact')));
    await tester.pumpAndSettle();
    expect(find.text('Enter your name.'), findsOneWidget);
    expect(find.text('Enter your email address.'), findsOneWidget);

    await tester.enterText(find.byKey(const Key('name-field')), 'Riley');
    await tester.enterText(find.byKey(const Key('email-field')), 'riley@example.test');
    await tester.tap(find.byKey(const Key('submit-contact')));
    await tester.pumpAndSettle();

    expect(find.text('Thanks, Riley. Your contact was saved.'), findsOneWidget);
    expect(find.text('Confirmation sent to riley@example.test.'), findsOneWidget);
    semantics.dispose();
  });
}
