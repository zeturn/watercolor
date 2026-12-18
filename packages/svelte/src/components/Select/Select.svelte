<script lang="ts">
  let {
    value = $bindable(''),
    options = [],
    placeholder = '',
    disabled = false,
    error = false,
    multiple = false,
    size = 'md',
    class: className = '',
    onchange,
    ...rest
  }: {
    value?: any;
    options?: Array<{ value: any; label: string; disabled?: boolean }>;
    placeholder?: string;
    disabled?: boolean;
    error?: boolean;
    multiple?: boolean;
    size?: 'sm' | 'md' | 'lg';
    class?: string;
    onchange?: (e: Event) => void;
    [key: string]: any
  } = $props()
</script>

<div class="wc-select wc-select--{size} {error ? 'wc-select--error' : ''} {disabled ? 'wc-select--disabled' : ''} {className}">
  {#if multiple}
    <select class="wc-select__field" bind:value {disabled} multiple {onchange} {...rest}>
      {#each options as option (option.value)}
        <option value={option.value} disabled={option.disabled}>{option.label}</option>
      {/each}
    </select>
  {:else}
    <select class="wc-select__field" bind:value {disabled} {onchange} {...rest}>
      {#if placeholder}
        <option value="" disabled selected={value === ''}>{placeholder}</option>
      {/if}
      {#each options as option (option.value)}
        <option value={option.value} disabled={option.disabled}>{option.label}</option>
      {/each}
    </select>
  {/if}
  <span class="wc-select__arrow" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" focusable="false">
      <path d="m6 9 6 6 6-6" />
    </svg>
  </span>
</div>

<style>
  .wc-select {
    position: relative;
    display: inline-flex;
    width: 100%;
    box-sizing: border-box;
  }
  .wc-select__field {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    border: 0;
    border-radius: 8px;
    background: var(--wc-field-bg, #e0e0e0);
    color: var(--wc-text-primary, #1a1a1a);
    font: inherit;
    cursor: pointer;
    box-sizing: border-box;
  }
  .wc-select--sm .wc-select__field { min-height: 32px; padding: 0 28px 0 10px; font-size: 0.8125rem; }
  .wc-select--md .wc-select__field { min-height: 40px; padding: 0 30px 0 12px; font-size: 0.875rem; }
  .wc-select--lg .wc-select__field { min-height: 48px; padding: 0 32px 0 14px; font-size: 1rem; }
  .wc-select__field:hover:not(:disabled, :focus) { background: var(--wc-field-hover-bg, #dbdbdb); }
  .wc-select__field:focus {
    background: var(--wc-field-focus-bg, #d1d1d1);
    outline: 0;
  }
  .wc-select__field:focus-visible { box-shadow: 0 0 0 4px color-mix(in srgb, var(--wc-field-focus-ring, #0b6bdc) 38%, transparent); }
  .wc-select--error .wc-select__field { background: var(--wc-state-error-bg, #fee2e2); }
  .wc-select--error .wc-select__field:focus-visible { box-shadow: 0 0 0 4px color-mix(in srgb, var(--wc-danger, #ef4444) 38%, transparent); }
  .wc-select__field:disabled { background: var(--wc-field-disabled-bg, #e0e0e0); color: var(--wc-text-disabled, #919191); cursor: not-allowed; }
  @media (forced-colors: active) { .wc-select__field:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; box-shadow: none; } }
  .wc-select__arrow {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: var(--wc-text-secondary, #6b7280);
    display: grid;
    width: 20px;
    height: 20px;
    place-items: center;
  }
  .wc-select__arrow svg { display: block; width: 100%; height: 100%; }
</style>
