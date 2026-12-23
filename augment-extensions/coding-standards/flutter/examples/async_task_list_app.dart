import 'package:material_ui/material_ui.dart';

void main() => runApp(const AsyncTaskListApp());

class TaskRepository {
  const TaskRepository({
    this.tasks = const <String>[
      'Check the supported Flutter channel.',
      'Test the form at a larger text scale.',
    ],
    this.fail = false,
  });

  final List<String> tasks;
  final bool fail;

  Future<List<String>> loadTasks() async {
    await Future<void>.delayed(const Duration(milliseconds: 250));
    if (fail) throw StateError('The local task source is unavailable.');
    return tasks;
  }
}

class AsyncTaskListApp extends StatelessWidget {
  const AsyncTaskListApp({super.key, this.repository = const TaskRepository()});

  final TaskRepository repository;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Task List',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepPurple)),
      home: TaskListPage(repository: repository),
    );
  }
}

class TaskListPage extends StatefulWidget {
  const TaskListPage({super.key, required this.repository});

  final TaskRepository repository;

  @override
  State<TaskListPage> createState() => _TaskListPageState();
}

class _TaskListPageState extends State<TaskListPage> {
  late Future<List<String>> _tasks;

  @override
  void initState() {
    super.initState();
    _tasks = widget.repository.loadTasks();
  }

  @override
  void didUpdateWidget(covariant TaskListPage oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.repository != widget.repository) {
      _tasks = widget.repository.loadTasks();
    }
  }

  void _retry() {
    setState(() => _tasks = widget.repository.loadTasks());
  }

  Widget _buildResult(AsyncSnapshot<List<String>> snapshot) {
    if (snapshot.connectionState != ConnectionState.done) {
      return const Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [CircularProgressIndicator(), SizedBox(height: 12), Text('Loading tasks')],
        ),
      );
    }

    if (snapshot.hasError) {
      return Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text('Could not load tasks. Try again.'),
            const SizedBox(height: 12),
            FilledButton(onPressed: _retry, child: const Text('Retry')),
          ],
        ),
      );
    }

    final tasks = snapshot.data ?? const <String>[];
    if (tasks.isEmpty) return const Center(child: Text('No tasks yet.'));

    return ListView.builder(
      itemCount: tasks.length,
      itemBuilder: (context, index) => ListTile(
        key: ValueKey('task-$index'),
        leading: const Icon(Icons.check_circle_outline),
        title: Text(tasks[index]),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Tasks'),
        actions: [
          IconButton(
            tooltip: 'Reload tasks',
            onPressed: _retry,
            icon: const Icon(Icons.refresh),
          ),
        ],
      ),
      body: FutureBuilder<List<String>>(
        future: _tasks,
        builder: (context, snapshot) => _buildResult(snapshot),
      ),
    );
  }
}
