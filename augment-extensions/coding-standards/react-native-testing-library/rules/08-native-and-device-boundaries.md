# Native and device boundaries

RNTL runs JavaScript component tests in Node and simulates a React Native runtime on Test Renderer. It does not run iOS or Android platform code, render a real native view hierarchy, install an application, or communicate with a simulator, emulator, or device.

## State the evidence level accurately

A passing RNTL test supports a claim about the component behavior represented by the rendered JavaScript tree and the interactions simulated by its APIs. It does not establish that the native implementation, operating-system permissions, real keyboard, hardware gesture, network stack, or app packaging works.

When a risk depends on native code or the actual device, use a native integration or device end-to-end test that exercises that boundary. Appium is one separate option for device automation. Keep its driver, platform, and device requirements in the device-testing guidance.

## Treat accessibility checks as partial evidence

Queries by role and label, and matchers for accessible state, can check accessibility-related props exposed by the rendered tree. They help make semantics intentional and can catch missing roles, labels, or state values.

They do not verify screen-reader speech, focus order on iOS or Android, operating-system accessibility services, touch target behavior, contrast, or complete accessibility conformance. Validate those aspects with the appropriate platform or assistive-technology checks and report the environment actually exercised.

## Keep simulator and device results separate

Do not label a Node renderer test as an emulator, simulator, native integration, or end-to-end test. Record separate evidence for each runtime. A unit or component test can complement device tests, but neither result implies the other.

When reporting a result:

- Name the runtime that executed the test, such as Node with Test Renderer, iOS simulator, or Android device.
- Limit the claim to behaviors exercised in that runtime.
- Track native rendering, operating-system behavior, and assistive-technology checks as separate evidence.

For example, this component assertion checks the accessibility props exposed in the simulated tree:

```tsx
await render(<SaveButton accessibilityLabel="Save changes" />);
expect(screen.getByRole('button', { name: 'Save changes' })).toBeOnTheScreen();
```

It does not verify VoiceOver or TalkBack speech.

See the [React Native testing overview](https://reactnative.dev/docs/testing-overview) and [RNTL introduction](https://oss.callstack.com/react-native-testing-library/docs/start/intro).
