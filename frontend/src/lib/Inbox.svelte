<script>
  import {
    API,
    showPopup,
    currentAddress,
    currentEmail,
    isPreviewActive,
    slots,
    addressAliases,
  } from "../stores/page";

  $: selectedAddress = $currentAddress;
  $: previewActive = $isPreviewActive;
  async function refreshSelectedInbox() {
    if (!selectedAddress.email) return;
    const content = await fetch(API + "/get-emails", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address: selectedAddress.email }),
      credentials: "include",
    });

    if (!content.ok) {
      if (content.status == 401)
        return showPopup("You're Unauthorized to do this!");
      if (content.status === 400)
        return showPopup("Must Specify address to read emails from!");
      if (content.status === 429) return showPopup("Invalid Email Format");
      return showPopup("Something went wrong.");
    }

    if (content.status === 204) {
      selectedAddress.emails = [];
      return;
    }

    const emailjson = await content.json();
    currentAddress.set({ ...selectedAddress, emails: emailjson.mails });
    slots.update((old) =>
      old.map((s) =>
        s.email === selectedAddress.email
          ? { ...s, emails: emailjson.mails }
          : s,
      ),
    );
    currentAddress.set({ ...selectedAddress, emails: emailjson.mails });
  }

  async function clearSelectedInbox() {
    if (!selectedAddress.email) return;
    for (let email of selectedAddress.emails) {
      const res = await fetch(API + "/delete-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.id }),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 401)
          return showPopup("You're Unauthorized to perform this action.");
        if (res.status === 400)
          return showPopup("You must specify an email to delete!");
      }
    }
    await refreshSelectedInbox();
  }

  async function deleteEmail(emailId) {
    const res = await fetch(API + "/delete-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: emailId }),
      credentials: "include",
    });

    if (!res.ok) {
      if (res.status === 401)
        return showPopup("You're Unauthorized to perform this action.");
      if (res.status === 400)
        return showPopup("You must specify an email to delete!");
    }
    isPreviewActive.set(false);
    currentEmail.set({
      id: 0,
      address_id: 0,
      sender: "",
      subject: "",
      body: "",
      created_at: "",
    });
    refreshSelectedInbox();
  }

  async function switchPreview(email) {
    currentEmail.set(email);
    isPreviewActive.set(!previewActive);
  }
</script>

<main>
  <div class="inbox-header">
    <div>
      <h3 id="selectedEmailAddress">
        {$addressAliases[selectedAddress.email] || selectedAddress.email || "No address selected"}
      </h3>
      {#if $addressAliases[selectedAddress.email]}
        <div class="selected-address">{selectedAddress.email}</div>
      {/if}
      <div class="email-time">Each email will self-delete in 10 days.</div>
    </div>
    <div style="display: flex; gap: 1rem; align-items: center;">
      <button class="btn btn-danger btn-sm" on:click={clearSelectedInbox}
        >Clear All</button
      >
    </div>
  </div>

  <div class="email-list">
    {#each selectedAddress.emails as email}
      <div class="email-row">
        <div class="email-item" on:click={() => switchPreview(email)}>
          <div class="email-subject">{email.subject}</div>
          <div class="email-from">{email.sender}</div>
        </div>

        <button
          class="delete-btn"
          on:click|stopPropagation={() => deleteEmail(email.id)}
          title="Delete email"
        >
          Delete
        </button>
      </div>
    {/each}

    {#if !selectedAddress.emails.length}
      <div
        style="padding: 3rem; text-align: center; color: var(--text-secondary);"
      >
        <div class="empty-title">Your inbox is empty</div>
        <div>New messages will appear here.</div>
      </div>
    {/if}
  </div>
</main>
<style>
  .inbox-header {
    padding: 1.5rem;
    border-bottom: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .email-list {
    max-height: 500px;
    overflow-y: auto;
  }

  .email-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--border);
    transition: 0.3s ease;
  }

  .email-row:hover {
    background: var(--bg-tertiary);
  }

  .email-item {
    padding: 1.5rem;
    cursor: pointer;
    flex: 1;
    border-bottom: none;
  }

  .delete-btn {
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 1rem;
    margin-right: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: all 0.2s ease;
    opacity: 0.75;
  }

  .delete-btn:hover {
    opacity: 1;
    transform: scale(1.1);
    background: rgba(239, 68, 64, 0.1);
    box-shadow: 0 0 12px rgba(239, 68, 64, 0.4);
  }

  .email-subject {
    font-weight: 600;
    margin-bottom: 0.25rem;
  }

  .email-from {
    color: var(--text-secondary);
    margin-bottom: 0.25rem;
  }

  .email-time {
    color: var(--text-secondary);
    font-size: 0.85rem;
  }
  .selected-address { color: var(--text-secondary); font: 0.8rem monospace; margin-top: 0.25rem; }
  .empty-title { color: var(--text-primary); font-weight: 600; margin-bottom: 0.35rem; }
  .delete-btn { color: var(--text-secondary); border: 1px solid var(--border); border-radius: 6px; background: transparent; padding: 0.45rem 0.65rem; font-size: 0.78rem; cursor: pointer; }
  .delete-btn:hover { color: #fca5a5; border-color: #7f343a; }
</style>
