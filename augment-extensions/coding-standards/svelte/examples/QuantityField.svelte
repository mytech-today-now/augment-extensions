<script lang="ts">
  type Props = {
    label: string;
    value?: number;
    min?: number;
    max?: number;
  };

  let {
    label,
    value = $bindable(1),
    min = 1,
    max = 10
  }: Props = $props();
</script>

<label>
  {label}
  <input type="number" bind:value min={min} max={max} step="1" />
</label>
