<script>
  import { onMount } from "svelte";
  import { selectedAddressId, selectedMailId } from "../stores/page.js";
  import { refreshAll } from "./mailbox.js";
  import AddressList from "./AddressList.svelte";
  import Inbox from "./Inbox.svelte";
  import EmailPreview from "./EmailPreview.svelte";

  let view = $state("messages");

  onMount(() => {
    refreshAll();
    const timer = setInterval(refreshAll, 5000);
    return () => clearInterval(timer);
  });

  function selectAddress(id) {
    if ($selectedAddressId !== id) selectedMailId.set(null);
    selectedAddressId.set(id);
    view = "messages";
  }

  function openMail(id) {
    selectedMailId.set(id);
    view = "reader";
  }
</script>

<div class="workspace" data-view={view}>
  <AddressList onselect={selectAddress} />
  <Inbox onopen={openMail} onback={() => (view = "addresses")} />
  <EmailPreview onback={() => (view = "messages")} />
</div>

<style>
  .workspace {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: 264px minmax(300px, 380px) minmax(0, 1fr);
  }

  .workspace > :global(*) {
    min-height: 0;
    min-width: 0;
  }

  @media (max-width: 1180px) {
    .workspace {
      grid-template-columns: 248px minmax(0, 1fr);
    }

    .workspace > :global(.pane-list),
    .workspace > :global(.pane-reader) {
      grid-column: 2;
      grid-row: 1;
    }

    .workspace[data-view="reader"] > :global(.pane-list),
    .workspace:not([data-view="reader"]) > :global(.pane-reader) {
      display: none;
    }
  }

  @media (max-width: 760px) {
    .workspace {
      grid-template-columns: minmax(0, 1fr);
    }

    .workspace > :global(*) {
      grid-column: 1 !important;
      grid-row: 1 !important;
    }

    .workspace:not([data-view="addresses"]) > :global(.pane-addresses),
    .workspace[data-view="addresses"] > :global(.pane-list) {
      display: none;
    }
  }
</style>
