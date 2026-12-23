import 'package:material_ui/material_ui.dart';

void main() => runApp(const AdaptiveNotesApp());

class AdaptiveNotesApp extends StatelessWidget {
  const AdaptiveNotesApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Adaptive Notes',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal)),
      home: const NotesPage(),
    );
  }
}

class NotesPage extends StatefulWidget {
  const NotesPage({super.key});

  @override
  State<NotesPage> createState() => _NotesPageState();
}

class _NotesPageState extends State<NotesPage> {
  static const _notes = <String>[
    'Keep form values when validation fails.',
    'Check the empty state with a small window.',
    'Use a stable key when a stateful list item can move.',
  ];

  int _section = 0;
  int? _selectedNote;

  void _selectSection(int section) {
    setState(() => _section = section);
  }

  Widget _buildSection() {
    if (_section == 1) {
      return const Center(
        child: Padding(
          padding: EdgeInsets.all(24),
          child: Text('Choose a layout that fits the available space.'),
        ),
      );
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.all(16),
          child: Text('Notes', style: Theme.of(context).textTheme.headlineSmall),
        ),
        Expanded(
          child: ListView.builder(
            itemCount: _notes.length,
            itemBuilder: (context, index) => Card(
              child: ListTile(
                key: ValueKey('note-$index'),
                selected: _selectedNote == index,
                title: Text(_notes[index]),
                onTap: () => setState(() => _selectedNote = index),
              ),
            ),
          ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final useWideNavigation = constraints.maxWidth >= 720;
        final content = _buildSection();

        return Scaffold(
          appBar: AppBar(title: const Text('Adaptive Notes')),
          body: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1000),
              child: useWideNavigation
                  ? Row(
                      children: [
                        NavigationRail(
                          selectedIndex: _section,
                          onDestinationSelected: _selectSection,
                          labelType: NavigationRailLabelType.all,
                          destinations: const [
                            NavigationRailDestination(
                              icon: Icon(Icons.notes),
                              label: Text('Notes'),
                            ),
                            NavigationRailDestination(
                              icon: Icon(Icons.info_outline),
                              label: Text('About'),
                            ),
                          ],
                        ),
                        const VerticalDivider(width: 1),
                        Expanded(child: content),
                      ],
                    )
                  : content,
            ),
          ),
          bottomNavigationBar: useWideNavigation
              ? null
              : NavigationBar(
                  selectedIndex: _section,
                  onDestinationSelected: _selectSection,
                  destinations: const [
                    NavigationDestination(
                      icon: Icon(Icons.notes),
                      label: 'Notes',
                    ),
                    NavigationDestination(
                      icon: Icon(Icons.info_outline),
                      label: 'About',
                    ),
                  ],
                ),
        );
      },
    );
  }
}
