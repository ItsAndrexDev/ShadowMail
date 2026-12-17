<script>
  import { copyText } from "../stores/page.js";
  import { COLORS, saveAddress, deleteAddress } from "./mailbox.js";
  import Icon from "./Icon.svelte";

  let { address, onclose } = $props();

  let mode = $state("menu");
  let alias = $state("");
  let busy = $state(false);

  async function saveAlias(event) {
    event.preventDefault();
    busy = true;
    const ok = await saveAddress(address, alias, address.color);
    busy = false;
    if (ok) mode = "menu";
  }

  async function setColor(color) {
    if (color !== address.color) await saveAddress(address, address.alias, color);
  }

  async function remove() {
    busy = true;
    await deleteAddress(address);
    busy = false;
    onclose();
  }

  function focusOnMount(node) {
    node.focus();
    node.select();
  }

  function onKey(event) {
    if (event.key === "Escape") {
      if (mode === "menu") onclose();
      else mode = "menu";
    }
  }
</script>

<svelte:window onkeydown={onKey} />

<div class="panel">
  <div class="full mono">{address.email}</div>

  {#if mode === "rename"}
    <form class="rename" onsubmit={saveAlias}>
      <label class="sr-only" for="alias-{address.id}">Name</label>
      <input
        id="alias-{address.id}"
        class="input"
        bind:value={alias}
        maxlength="40"
        placeholder="e.g. Shopping"
        use:focusOnMount
      />
      <div class="rename-actions">
        <button type="button" class="btn btn-sm" onclick={() => (mode = "menu")}>Cancel</button>
        <button type="submit" class="btn btn-primary btn-sm" disabled={busy}>Save</button>
      </div>
    </form>
  {:else if mode === "confirm"}
    <div class="confirm">
      <p>Delete this address? Its messages are removed too, and it can't be recovered.</p>
      <div class="rename-actions">
        <button class="btn btn-sm" onclick={() => (mode = "menu")}>Cancel</button>
        <button class="btn btn-danger-solid btn-sm" onclick={remove} disabled={busy}>Delete</button>
      </div>
    </div>
  {:else}
    <div class="actions">
      <button onclick={() => copyText(address.email)}><Icon name="copy" /> Copy address</button>
      <button onclick={() => { alias = address.alias; mode = "rename"; }}><Icon name="pencil" /> {address.alias ? "Rename" : "Add a name"}</button>
    </div>

    <div class="colors" role="radiogroup" aria-label="Label colour">
      {#each COLORS as color}
        <button
          class="color"
          role="radio"
          aria-checked={color === address.color}
          aria-label="Colour {color}"
          style="--c:{color}"
          onclick={() => setColor(color)}
        ></button>
      {/each}
    </div>

    <div class="actions">
      <button class="danger" onclick={() => (mode = "confirm")}><Icon name="trash" /> Delete address</button>
    </div>
  {/if}
</div>

<style>
  .panel {
    margin: 4px 0 8px;
    padding: 8px;
    background: var(--surface-2);
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
    font-size: 13.5px;
  }

  .full {
    padding: 4px 6px 8px;
    font-size: 12px;
    color: var(--text-3);
    overflow-wrap: anywhere;
  }

  .actions {
    display: grid;
  }

  .actions button {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 32px;
    padding: 0 6px;
    border-radius: var(--radius-sm);
    color: var(--text-2);
    text-align: left;
  }

  .actions button:hover {
    background: var(--surface-3);
    color: var(--text);
  }

  .actions .danger:hover {
    color: var(--danger);
  }

  .colors {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    gap: 6px;
    margin: 8px 0;
    padding: 10px 6px;
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
  }

  .color {
    aspect-ratio: 1;
    border-radius: 3px;
    background: var(--c);
  }

  .color[aria-checked="true"] {
    outline: 2px solid var(--text);
    outline-offset: 2px;
  }

  .rename,
  .confirm {
    display: grid;
    gap: 8px;
    padding: 0 2px 2px;
  }

  .rename .input {
    height: 34px;
    font-size: 13.5px;
  }

  .confirm p {
    padding: 0 4px;
    color: var(--text-2);
  }

  .rename-actions {
    display: flex;
    justify-content: flex-end;
    gap: 6px;
  }

  .rename-actions .btn:not(.btn-primary):not(.btn-danger-solid) {
    color: var(--text-2);
  }

  .rename-actions .btn:not(.btn-primary):not(.btn-danger-solid):hover {
    background: var(--surface-3);
    color: var(--text);
  }
</style>
