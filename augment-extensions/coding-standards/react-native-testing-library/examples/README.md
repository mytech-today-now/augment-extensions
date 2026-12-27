# React Native Testing Library examples

These examples use synthetic reminder data and show RNTL v14 APIs. They are documentation snippets for a consuming React Native app, not a bundled app or an installable fixture.

## Version baseline

The checked example snapshot is RNTL 14.1.1, React 19.3.1, React Native 0.89.1, `test-renderer` 1.3.4, Jest 30.5.2, the matching React Native Jest preset, and Node.js `^22.13.0 || >=24`. These versions reflect the RNTL repository package metadata checked on 2026-12-26. They are not a required upgrade for another application.

RNTL is installed as `@testing-library/react-native`. Install `test-renderer` that matches the React minor in the consuming app. Keep the app's existing React Native preset, transforms, package manager, and test commands. Linking this module does not install any of these dependencies.

## Synthetic component

```jsx
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

export function ReminderForm({ saveReminder }) {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('idle');

  async function submit() {
    const value = title.trim();
    if (!value) return;

    setStatus('saving');
    try {
      await saveReminder(value);
      setStatus('saved');
    } catch {
      setStatus('error');
    }
  }

  return (
    <View>
      <Text>New reminder</Text>
      <TextInput
        accessibilityLabel="Reminder title"
        value={title}
        onChangeText={setTitle}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Save reminder"
        disabled={!title.trim() || status === 'saving'}
        onPress={submit}
      >
        <Text>Save</Text>
      </Pressable>
      {status === 'saving' ? <Text>Saving reminder</Text> : null}
      {status === 'saved' ? <Text>Reminder saved</Text> : null}
      {status === 'error' ? (
        <Text accessibilityRole="alert">Could not save reminder</Text>
      ) : null}
    </View>
  );
}
```

## Behavior, accessible queries, and async success

```jsx
import { render, screen, userEvent } from '@testing-library/react-native';
import { ReminderForm } from './ReminderForm';

test('saves the reminder entered by the user', async () => {
  const saveReminder = jest.fn().mockResolvedValue(undefined);
  const user = userEvent.setup();

  await render(<ReminderForm saveReminder={saveReminder} />);

  expect(screen.queryByText('Reminder saved')).toBeNull();
  await user.type(
    screen.getByRole('textbox', { name: 'Reminder title' }),
    'Call Maya',
  );
  await user.press(screen.getByRole('button', { name: 'Save reminder' }));

  expect(await screen.findByText('Reminder saved')).toBeOnTheScreen();
  expect(saveReminder).toHaveBeenCalledWith('Call Maya');
});
```

This test uses RNTL v14, so `render` and user interactions are awaited. The RNTL import supplies the documented Jest matcher. `queryByText` expresses expected absence before the action, while `findByText` waits for the async result.

## Async failure state

```jsx
test('shows an accessible error when saving fails', async () => {
  const saveReminder = jest.fn().mockRejectedValue(new Error('offline'));
  const user = userEvent.setup();

  await render(<ReminderForm saveReminder={saveReminder} />);
  await user.type(
    screen.getByRole('textbox', { name: 'Reminder title' }),
    'Call Maya',
  );
  await user.press(screen.getByRole('button', { name: 'Save reminder' }));

  expect(await screen.findByRole('alert'))
    .toHaveTextContent('Could not save reminder');
  expect(saveReminder).toHaveBeenCalledWith('Call Maya');
});
```

The service is a focused boundary mock. The assertion still checks the user-visible error state. No network request is made.

## Shared provider wrapper

If a component requires app context, use the project's real provider and fresh synthetic values. For example, adapt the wrapper to the consuming app's provider API:

```jsx
function TestProviders({ children }) {
  const value = createTestSession({ userId: 'user-1' });
  return <SessionProvider value={value}>{children}</SessionProvider>;
}

await render(<AccountSummary />, { wrapper: TestProviders });
expect(screen.getByText('Account summary')).toBeOnTheScreen();
```

`SessionProvider` and `createTestSession` represent app-owned fixtures and are not RNTL APIs. Do not share mutable provider state between tests. For RNTL v13, use the synchronous API and its matching documentation instead of copying the v14 snippets.
