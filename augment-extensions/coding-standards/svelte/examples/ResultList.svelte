<script lang="ts">
  import type { Snippet } from 'svelte';

  type Contact = {
    id: string;
    name: string;
    email: string;
  };

  let {
    contacts,
    row
  }: {
    contacts: Contact[];
    row: Snippet<[Contact]>;
  } = $props();
</script>

<ul aria-label="Contacts">
  {#each contacts as contact (contact.id)}
    <li>{@render row(contact)}</li>
  {/each}
</ul>
