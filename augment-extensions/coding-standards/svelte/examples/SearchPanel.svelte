<script lang="ts">
  import { onDestroy } from 'svelte';
  import ResultList from './ResultList.svelte';

  type Contact = {
    id: string;
    name: string;
    email: string;
  };

  type SearchStatus = 'idle' | 'loading' | 'success' | 'error' | 'cancelled';

  const demoContacts: Contact[] = [
    { id: 'ava', name: 'Ava Chen', email: 'ava@example.test' },
    { id: 'mateo', name: 'Mateo Rivera', email: 'mateo@example.test' },
    { id: 'noor', name: 'Noor Patel', email: 'noor@example.test' }
  ];

  let query = $state('');
  let results = $state<Contact[]>([]);
  let status = $state<SearchStatus>('idle');
  let statusMessage = $derived(
    status === 'loading'
      ? 'Searching contacts.'
      : status === 'success'
        ? results.length + ' contacts found.'
        : status === 'error'
          ? 'Search failed. Try again.'
        : status === 'cancelled'
          ? 'Search cancelled. You can submit a new search.'
          : 'Enter at least two characters and search.'
  );

  let activeController: AbortController | undefined;
  let requestGeneration = 0;

  function waitForDemo(signal: AbortSignal): Promise<void> {
    return new Promise((resolve, reject) => {
      const finish = () => {
        signal.removeEventListener('abort', cancel);
        resolve();
      };
      const timer = setTimeout(finish, 120);
      const cancel = () => {
        clearTimeout(timer);
        reject(new DOMException('Search cancelled', 'AbortError'));
      };

      signal.addEventListener('abort', cancel, { once: true });
      if (signal.aborted) cancel();
    });
  }

  async function loadContacts(value: string, signal: AbortSignal): Promise<Contact[]> {
    await waitForDemo(signal);
    if (value.toLowerCase() === 'error') throw new Error('Demonstration failure');

    const normalized = value.toLowerCase();
    return demoContacts.filter(contact =>
      (contact.name + ' ' + contact.email).toLowerCase().includes(normalized)
    );
  }

  async function submitSearch(event: SubmitEvent) {
    event.preventDefault();
    const normalized = query.trim();
    if (normalized.length < 2) {
      requestGeneration += 1;
      activeController?.abort();
      activeController = undefined;
      status = 'idle';
      results = [];
      return;
    }

    activeController?.abort();
    const controller = new AbortController();
    activeController = controller;
    const generation = ++requestGeneration;
    status = 'loading';
    results = [];

    try {
      const contacts = await loadContacts(normalized, controller.signal);
      if (controller.signal.aborted || generation !== requestGeneration) return;
      results = contacts;
      status = 'success';
    } catch {
      if (controller.signal.aborted || generation !== requestGeneration) return;
      status = 'error';
    } finally {
      if (activeController === controller) activeController = undefined;
    }
  }

  function cancelSearch() {
    if (!activeController || status !== 'loading') return;
    requestGeneration += 1;
    activeController.abort();
    activeController = undefined;
    results = [];
    status = 'cancelled';
  }

  onDestroy(() => activeController?.abort());
</script>

{#snippet contactRow(contact: Contact)}
  <article>
    <h2>{contact.name}</h2>
    <p>{contact.email}</p>
  </article>
{/snippet}

<section aria-labelledby="contact-search-title">
  <h1 id="contact-search-title">Find a contact</h1>

  <form onsubmit={submitSearch}>
    <label for="contact-query">Name or email</label>
    <input
      id="contact-query"
      name="query"
      type="search"
      bind:value={query}
      minlength="2"
      required
    />
    <button type="submit" disabled={status === 'loading'}>Search</button>
    <button type="button" onclick={cancelSearch} hidden={status !== 'loading'}>Cancel search</button>
  </form>

  <p role="status" aria-live="polite">{statusMessage}</p>

  {#if status === 'success' && results.length === 0}
    <p>No contacts matched. Try another name or email.</p>
  {/if}

  {#if status === 'success' && results.length > 0}
    <ResultList contacts={results} row={contactRow} />
  {/if}
</section>
