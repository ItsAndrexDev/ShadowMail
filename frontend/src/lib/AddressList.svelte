<script>
  import { addresses, addressesLoaded, selectedAddressId } from "../stores/page.js";
  import { createAddress, MAX_ADDRESSES } from "./mailbox.js";
  import { addressLabel } from "./format.js";
  import AddressMenu from "./AddressMenu.svelte";
  import Icon from "./Icon.svelte";

  let { onselect } = $props();
  let menuFor = $state(null);
  let creating = $state(false);

  const full = $derived($addresses.length >= MAX_ADDRESSES);

  async function create() {
    creating = true;
    menuFor = null;
    await createAddress();
    creating = false;
    if ($selectedAddressId) onselect($selectedAddressId);
  }
</script>

<aside class="pane-addresses">
  <div class="head">
    <h2>Addresses</h2>
    <span class="count">{$addresses.length}/{MAX_ADDRESSES}</span>
  </div>

  <div class="new">
    <button class="btn btn-ghost btn-block" onclick={create} disabled={full || creating}>
      <Icon name="plus" />
      {creating ? "Creating…" : "New address"}
    </button>
  </div>

  <ul class="list">
    {#each $addresses as address (address.id)}
      <li class:active={address.id === $selectedAddressId}>
        <div class="row">
          <button class="item" onclick={() => onselect(address.id)} aria-current={address.id === $selectedAddressId}>
            <span class="swatch" style="background:{address.color}"></span>
            <span class="label" class:mono={!address.alias}>{addressLabel(address)}</span>
            {#if address.mails.length}
              <span class="badge">{address.mails.length}</span>
            {/if}
          </button>
          <button
            class="icon-btn more"
            class:open={menuFor === address.id}
            aria-label="Options for {addressLabel(address)}"
            aria-expanded={menuFor === address.id}
            onclick={() => (menuFor = menuFor === address.id ? null : address.id)}
          >
            <Icon name="more" />
          </button>
        </div>
        {#if menuFor === address.id}
          <AddressMenu {address} onclose={() => (menuFor = null)} />
        {/if}
      </li>
    {/each}
  </ul>

  {#if $addressesLoaded && !$addresses.length}
    <p class="empty">You don't have any addresses yet. Create one and it starts receiving mail straight away.</p>
  {/if}

  <p class="foot">Messages are deleted 10 days after they arrive.</p>
</aside>

<style>
  .pane-addresses {
    display: flex;
    flex-direction: column;
    background: var(--surface);
    border-right: 1px solid var(--line);
    overflow-y: auto;
  }

  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: 18px 16px 12px;
  }

  h2 {
    font-size: 13px;
    font-weight: 600;
  }

  .count {
    font-size: 12.5px;
    color: var(--text-3);
    font-variant-numeric: tabular-nums;
  }

  .new {
    padding: 0 12px 12px;
  }

  .list {
    padding: 0 8px;
  }

  li {
    border-radius: var(--radius);
  }

  li + li {
    margin-top: 1px;
  }

  .row {
    position: relative;
    display: flex;
    align-items: center;
  }

  .item {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    height: 36px;
    padding: 0 40px 0 10px;
    border-radius: var(--radius);
    font-size: 14px;
    text-align: left;
    color: var(--text-2);
    transition: background-color 120ms ease, color 120ms ease;
  }

  .item:hover {
    background: var(--surface-2);
    color: var(--text);
  }

  li.active .item {
    background: var(--surface-3);
    color: var(--text);
  }

  .swatch {
    width: 8px;
    height: 8px;
    flex: none;
    border-radius: 2px;
  }

  .label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .badge {
    font-size: 12px;
    color: var(--text-3);
    font-variant-numeric: tabular-nums;
  }

  .more {
    position: absolute;
    right: 4px;
    width: 28px;
    height: 28px;
    opacity: 0;
  }

  .row:hover .more,
  .more:focus-visible,
  .more.open,
  li.active .more {
    opacity: 1;
  }

  li.active .badge,
  .row:hover .badge {
    visibility: hidden;
  }

  .empty {
    margin: 8px 16px;
    font-size: 13px;
    color: var(--text-3);
  }

  .foot {
    margin-top: auto;
    padding: 16px;
    font-size: 12px;
    color: var(--text-3);
    border-top: 1px solid var(--line);
  }

  @media (hover: none) {
    .more {
      opacity: 1;
    }

    .badge {
      display: none;
    }
  }
</style>
