<script lang="ts">
  let {
    value = $bindable(''),
    type = 'text',
    placeholder = '',
    disabled = false,
    readonly = false,
    error = false,
    size = 'md',
    startIcon = '',
    endIcon = '',
    class: className = '',
    oninput,
    onchange,
    onfocus,
    onblur,
    ...rest
  }: {
    value?: string;
    type?: string;
    placeholder?: string;
    disabled?: boolean;
    readonly?: boolean;
    error?: boolean;
    size?: 'sm' | 'md' | 'lg';
    startIcon?: string;
    endIcon?: string;
    class?: string;
    oninput?: (e: Event) => void;
    onchange?: (e: Event) => void;
    onfocus?: (e: FocusEvent) => void;
    onblur?: (e: FocusEvent) => void;
    [key: string]: any
  } = $props()
</script>

<div class="wc-input wc-input--{size} {error ? 'wc-input--error' : ''} {disabled ? 'wc-input--disabled' : ''} {className}">
  {#if startIcon}<span class="wc-input__icon">{@html startIcon}</span>{/if}
  <input
    class="wc-input__field"
    {type}
    {placeholder}
    {disabled}
    {readonly}
    bind:value
    {oninput}
    {onchange}
    {onfocus}
    {onblur}
    {...rest}
  />
  {#if endIcon}<span class="wc-input__icon">{@html endIcon}</span>{/if}
</div>

<style>
  .wc-input {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    box-sizing: border-box;
    background: var(--wc-field-bg, #e0e0e0);
    border: 0;
    border-radius: 8px;
    color: var(--wc-text-primary, #1a1a1a);
    transition: background-color 0.15s ease, box-shadow 0.15s ease;
  }
  .wc-input--sm { min-height: 32px; padding: 0 10px; font-size: 0.8125rem; }
  .wc-input--md { min-height: 40px; padding: 0 12px; font-size: 0.875rem; }
  .wc-input--lg { min-height: 48px; padding: 0 14px; font-size: 1rem; }
  .wc-input:hover:not(:focus-within, .wc-input--disabled) { background: var(--wc-field-hover-bg, #dbdbdb); }
  .wc-input:focus-within {
    background: var(--wc-field-focus-bg, #d1d1d1);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--wc-field-focus-ring, #0b6bdc) 38%, transparent);
  }
  .wc-input--error { background: var(--wc-state-error-bg, #fee2e2); }
  .wc-input--error:focus-within { box-shadow: 0 0 0 4px color-mix(in srgb, var(--wc-danger, #ef4444) 38%, transparent); }
  @media (forced-colors: active) { .wc-input:focus-within { outline: 2px solid Highlight; outline-offset: 2px; box-shadow: none; } }
  .wc-input--disabled { background: var(--wc-field-disabled-bg, #e0e0e0); color: var(--wc-text-disabled, #919191); cursor: not-allowed; }
  .wc-input__field {
    flex: 1 1 auto;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    padding: 0;
  }
  .wc-input__field::placeholder { color: var(--wc-field-placeholder, #444444); }
  .wc-input__field:disabled { cursor: not-allowed; }
  .wc-input__icon { display: inline-flex; color: var(--wc-text-secondary, #6b7280); flex: 0 0 auto; }
</style>
