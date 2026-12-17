<script>
  import { toasts, dismissToast } from "../stores/page.js";
  import Icon from "./Icon.svelte";
</script>

<div class="toasts" role="status" aria-live="polite">
  {#each $toasts as t (t.id)}
    <div class="toast" class:error={t.kind === "error"}>
      <span>{t.message}</span>
      <button class="dismiss" aria-label="Dismiss" onclick={() => dismissToast(t.id)}>
        <Icon name="close" size={14} />
      </button>
    </div>
  {/each}
</div>

<style>
  .toasts {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 1000;
    display: grid;
    gap: 8px;
    width: min(360px, calc(100vw - 40px));
  }

  .toast {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 8px 10px 14px;
    background: var(--surface-3);
    border: 1px solid var(--line-strong);
    border-left: 2px solid var(--text-3);
    border-radius: var(--radius);
    font-size: 13.5px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  }

  .toast.error {
    border-left-color: var(--danger);
  }

  .dismiss {
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    flex: none;
    border-radius: var(--radius-sm);
    color: var(--text-3);
  }

  .dismiss:hover {
    color: var(--text);
    background: var(--line-strong);
  }
</style>
