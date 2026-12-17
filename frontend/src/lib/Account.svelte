<script>
  // @ts-nocheck
  import { showPopup, API, currentAddress, slots, addressAliases, setAddressAlias } from "../stores/page";
  import EmailPreview from "./EmailPreview.svelte";
  import Inbox from "./Inbox.svelte";
  import { onMount, onDestroy } from 'svelte';
  // reactive store subscriptions
  $: selectedAddress = $currentAddress;
  let editingAddress = "";
  let aliasDraft = "";

  function editAlias(slot) {
    editingAddress = slot.email;
    aliasDraft = $addressAliases[slot.email] || "";
  }

  function saveAlias(address) {
    setAddressAlias(address, aliasDraft);
    editingAddress = "";
  }

  function createSlot(id, address, mails = []) {
    if ($slots.length >= 12) {
      showPopup("Maximum of 12 email slots reached!");
      return;
    }

    const newSlot = {
      id,
      email: address,
      emails: mails,
    };

    slots.set([...$slots, newSlot]);
    currentAddress.set(newSlot);
  }

  async function getExistingSlots() {
    const res = await fetch(API + "/get-addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
      credentials: "include",
    });

    if (!res.ok) {
      if (res.status === 401)
        return showPopup("You're Unauthorized to do this.");
      return showPopup("Something went wrong.");
    }

    const json = await res.json();

    // Copy current slots into a map for easy updating
    const currentSlotsMap = new Map($slots.map((s) => [s.id, s]));

    for (let address of json.addresses) {
      const content = await fetch(API + "/get-emails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address: address.address }),
        credentials: "include",
      });

      let emails = [];
      if (content.ok && content.status !== 204) {
        const emailjson = await content.json();
        emails = emailjson.mails;
      }

      // Update existing slot or create new one
      if (currentSlotsMap.has(address.id)) {
        currentSlotsMap.get(address.id).emails = emails;
      } else {
        currentSlotsMap.set(address.id, {
          id: address.id,
          email: address.address,
          emails,
        });
      }
    }

    // Convert map back to array and update store once everything is fetched
    const newSlots = Array.from(currentSlotsMap.values());
    slots.set(newSlots);

    // Preserve selected address if it still exists
    const selected = newSlots.find((s) => s.email === $currentAddress.email);
    if (selected) {
      currentAddress.set(selected);
    } else if (newSlots.length > 0) {
      currentAddress.set(newSlots[0]);
    } else {
      currentAddress.set({ emails: [] });
    }
  }

  getExistingSlots();

  // Auto-Refresh every 1 sec
  let interval;
  onMount(() => {
    interval = setInterval(getExistingSlots, 1000)
  })
  onDestroy(() => {
    clearInterval(interval)
  })

  async function generateNewSlot() {
    const res = await fetch(API + "/new-address", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
      credentials: "include",
    });

    if (!res.ok) {
      if (res.status == 401) return showPopup("You're Unauthorized to do this");
      if (res.status == 429)
        return showPopup("Maximum amount of emails reached.");
      return showPopup("Something went wrong.");
    }

    const json = await res.json();
    createSlot(json.id, json.address);
  }

  async function deleteEmailSlot(address) {
    const res = await fetch(API + "/delete-address", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address }),
      credentials: "include",
    });

    if (res.ok) {
      // Remove deleted slot from slots array
      const newSlots = $slots.filter((s) => s.email !== address);
      slots.set(newSlots);

      // Update selected address if it was deleted
      if ($currentAddress.email === address) {
        currentAddress.set(newSlots[0] ?? { emails: [] });
      }
    } else if (res.status == 401) {
      showPopup("You're not authorized to perform this action.");
    } else if (res.status === 429) {
      showPopup("Invalid Address");
    } else {
      showPopup("Something went wrong.");
    }
  }

  async function copyAddress(address) {
    navigator.clipboard
      .writeText(address)
      .then(() => showPopup("Copied to clipboard!"))
      .catch((err) => {
        showPopup("Failed to copy!");
        console.error(err);
      });
  }
</script>

<main>
  <EmailPreview />
  <div id="account" class="page">
    <div class="account-container">
      <div class="account-header">
        <div
          style="display: flex; justify-content: space-between; align-items: center;"
        >
          <h2>Your ShadowMail Account</h2>
          <div style="display: flex; align-items: center; gap: 1rem;">
            <button class="btn btn-primary" on:click={generateNewSlot}
              >Create email address</button
            >
            <span style="color: var(--text-secondary);" id="slotCounter">
              {$slots.length}/12 slots used
            </span>
          </div>
        </div>
        <p style="color: var(--text-secondary); margin-bottom: 2rem;">
          Manage up to 12 temporary email addresses. No address will
          self-delete.
        </p>

        <!-- Email Slots Grid -->
        <div class="email-slots-grid" id="emailSlotsGrid">
          {#each $slots as slot (slot.id)}
            <div
              class="email-slot {slot.email === selectedAddress.email
                ? 'active'
                : ''}"
              on:click={() => currentAddress.set(slot)}
            >
              <div class="email-slot-header">
                <div class="email-slot-identity">
                  {#if editingAddress === slot.email}
                    <label class="alias-editor">
                      <span class="sr-only">Name for {slot.email}</span>
                      <input bind:value={aliasDraft} maxlength="40" placeholder="Name this address" on:keydown={(event) => event.key === 'Enter' && saveAlias(slot.email)} />
                    </label>
                  {:else}
                    {#if $addressAliases[slot.email]}
                      <div class="email-slot-alias">{$addressAliases[slot.email]}</div>
                    {/if}
                    <div class="email-slot-address">{slot.email}</div>
                  {/if}
                </div>
                <div class="email-slot-actions">
                  <button
                    on:click|stopPropagation={() => copyAddress(slot.email)}
                    class="slot-action-btn"
                    title="Copy email">Copy</button
                  >
                  <button
                    on:click|stopPropagation={() => editingAddress === slot.email ? saveAlias(slot.email) : editAlias(slot)}
                    class="slot-action-btn"
                    title="Set or edit address name">{editingAddress === slot.email ? "Save" : "Rename"}</button
                  >
                  {#if editingAddress === slot.email}
                    <button on:click|stopPropagation={() => editingAddress = ""} class="slot-action-btn">Cancel</button>
                  {/if}
                  <button
                    on:click|stopPropagation={() => deleteEmailSlot(slot.email)}
                    class="slot-action-btn danger-action"
                    title="Delete address">Delete</button
                  >
                </div>
              </div>
              <div class="email-slot-info">
                <span class="email-count">{slot.emails.length} emails</span>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <div class="inbox-container">
        <Inbox />
      </div>
    </div>
  </div>
</main>

<style>
  .account-container {
    max-width: 1120px;
    margin: 2.5rem auto;
    padding: 0 1.5rem;
  }
  .account-header {
    background: var(--bg-secondary);
    padding: 1.75rem;
    border-radius: 14px;
    margin-bottom: 1.5rem;
    border: 1px solid var(--border);
  }
  .inbox-container {
    background: var(--bg-secondary);
    border-radius: 14px;
    border: 1px solid var(--border);
    overflow: hidden;
  }
  .email-slots-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 0.85rem;
    margin: 1.5rem 0 0;
  }
  .email-slot {
    background: var(--bg-primary);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 1rem;
    cursor: pointer;
    transition: border-color 0.2s ease, background 0.2s ease;
  }
  .email-slot:hover { border-color: #46536b; }
  .email-slot.active {
    border-color: var(--accent);
    background: #171d29;
  }
  .email-slot-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.8rem;
  }
  .email-slot-identity { min-width: 0; }
  .email-slot-alias { font-size: 0.98rem; font-weight: 650; margin-bottom: 0.25rem; }
  .email-slot-address {
    font-family: monospace;
    font-size: 0.82rem;
    color: var(--text-primary);
    overflow-wrap: anywhere;
  }
  .email-slot-actions {
    display: flex;
    gap: 0.35rem;
    flex-shrink: 0;
  }
  .slot-action-btn {
    background: transparent;
    border: 1px solid var(--border);
    color: var(--text-secondary);
    border-radius: 6px;
    padding: 0.38rem 0.55rem;
    font-size: 0.75rem;
    cursor: pointer;
    transition: color 0.2s, border-color 0.2s, background 0.2s;
  }
  .slot-action-btn:hover { color: var(--text-primary); border-color: #64748b; background: var(--bg-tertiary); }
  .danger-action:hover { color: #fca5a5; border-color: #7f343a; }
  .alias-editor input {
    width: 100%; padding: 0.5rem 0.6rem; color: var(--text-primary);
    background: var(--bg-secondary); border: 1px solid var(--accent);
    border-radius: 6px; font: inherit; outline: none;
  }
  .email-slot-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--text-secondary);
    font-size: 0.78rem;
  }
  .email-count {
    background: #202b3c;
    color: #b8c5d8;
    border-radius: 999px;
    padding: 0.22rem 0.55rem;
    font-size: 0.72rem;
  }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  @media (max-width: 640px) {
    .account-container { margin: 1.25rem auto; padding: 0 0.85rem; }
    .account-header { padding: 1rem; }
    .email-slot-header { align-items: flex-start; flex-direction: column; }
  }
</style>
