# Widget Composition and Lifecycle

Compose small widgets around clear UI responsibilities. A widget is an immutable configuration; its `Element` represents its location in the tree, and a `State` object owns mutable state for a `StatefulWidget`. Keep `build` focused on describing UI. It can run often, so do not start requests, mutate shared state, or allocate resources there. See the [`State` lifecycle](https://api.flutter.dev/flutter/widgets/State-class.html), [`State.build`](https://api.flutter.dev/flutter/widgets/State/build.html), and [`State.dispose`](https://api.flutter.dev/flutter/widgets/State/dispose.html) API documentation.

Use `const` constructors and widgets when their inputs are constant. Extract a widget when it creates a meaningful boundary, isolates state, clarifies a repeated pattern, or makes a subtree easier to test. Avoid splitting solely to satisfy a line count.

Use keys to communicate identity where sibling widgets may be inserted, removed, or reordered and their existing element state must follow the same logical item. Prefer stable domain identifiers over list indexes when items can move. A `GlobalKey` provides cross-tree identity and access, so create it once at a justified owner and avoid using it as a general state-management shortcut. See the [`Key`](https://api.flutter.dev/flutter/foundation/Key-class.html) API.

Own each controller, focus node, animation, stream subscription, timer, and listener in one lifecycle scope. Create it once in `initState` or an explicit owner, update subscriptions when widget inputs change in `didUpdateWidget`, and release them in `dispose`. Call the superclass lifecycle method as required. Do not create a new `GlobalKey`, controller, or future in every build just to wire up a child.

After an `await`, check that a `State` remains mounted before calling `setState` or using its `BuildContext`. A mounted check avoids an invalid context access; cancel work when the underlying API supports cancellation so an obsolete request does not waste resources or update the wrong screen. Do not use a mounted check to excuse a resource that should have been disposed.
