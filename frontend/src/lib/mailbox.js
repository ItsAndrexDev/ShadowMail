import { get } from "svelte/store";
import {
  addresses,
  addressesLoaded,
  selectedAddressId,
  selectedMailId,
  post,
  readJson,
  toast,
  sessionExpired,
} from "../stores/page.js";

export const MAX_ADDRESSES = 12;

export const COLORS = [
  "#5478a8", "#527a66", "#a85b5b", "#8b6ca8",
  "#a87a45", "#438b91", "#b05280", "#6574b8",
  "#738344", "#b05f3e", "#4773a0", "#9b4f4f",
  "#5c8d78", "#8067a8", "#a18a3d", "#557d8b",
];

let revision = 0;
let refreshing = false;

function byNewest(a, b) {
  return String(b.created_at).localeCompare(String(a.created_at)) || b.id - a.id;
}

async function fetchMails(email, fallback) {
  const res = await post("/get-emails", { address: email });
  if (!res || !res.ok) return fallback;
  if (res.status === 204) return [];
  const data = await readJson(res);
  return Array.isArray(data?.mails) ? [...data.mails].sort(byNewest) : fallback;
}

function patchAddress(id, patch) {
  addresses.update((list) => list.map((a) => (a.id === id ? { ...a, ...patch } : a)));
}

export async function refreshAll() {
  if (refreshing) return;
  refreshing = true;
  const startedAt = revision;
  try {
    const res = await post("/get-addresses");
    if (!res) return;
    if (res.status === 401) return sessionExpired();
    if (!res.ok) return;

    const data = await readJson(res);
    const current = get(addresses);
    const next = await Promise.all(
      (data?.addresses ?? []).map(async (a) => {
        const previous = current.find((c) => c.id === a.id);
        return {
          id: a.id,
          email: a.address,
          alias: a.alias || "",
          color: a.banner_color || COLORS[0],
          mails: await fetchMails(a.address, previous?.mails ?? []),
        };
      }),
    );
    if (startedAt !== revision) return;

    addresses.set(next);
    addressesLoaded.set(true);
    const selected = get(selectedAddressId);
    if (!next.some((a) => a.id === selected)) {
      selectedAddressId.set(next[0]?.id ?? null);
      selectedMailId.set(null);
    }
  } finally {
    refreshing = false;
  }
}

export async function refreshAddress(address) {
  revision++;
  const mails = await fetchMails(address.email, address.mails);
  patchAddress(address.id, { mails });
}

export async function createAddress() {
  const res = await post("/new-address");
  if (!res) return toast("Could not reach the server", "error");
  if (res.status === 401) return sessionExpired();
  if (res.status === 429) return toast(`You already have ${MAX_ADDRESSES} addresses`, "error");
  if (!res.ok) return toast("Could not create an address", "error");

  const data = await readJson(res);
  revision++;
  addresses.update((list) => [
    ...list,
    { id: data.id, email: data.address, alias: data.alias || "", color: data.banner_color || COLORS[0], mails: [] },
  ]);
  selectedAddressId.set(data.id);
  selectedMailId.set(null);
  toast(`Created ${data.address}`);
}

export async function deleteAddress(address) {
  const res = await post("/delete-address", { address: address.email });
  if (!res) return toast("Could not reach the server", "error");
  if (res.status === 401) return sessionExpired();
  if (!res.ok) return toast("Could not delete the address", "error");

  revision++;
  const remaining = get(addresses).filter((a) => a.id !== address.id);
  addresses.set(remaining);
  if (get(selectedAddressId) === address.id) {
    selectedAddressId.set(remaining[0]?.id ?? null);
    selectedMailId.set(null);
  }
  toast("Address deleted");
}

export async function saveAddress(address, alias, color) {
  const res = await post("/address-settings", { id: address.id, alias, banner_color: color });
  if (res?.status === 401) {
    sessionExpired();
    return false;
  }
  if (!res?.ok) {
    toast(res ? "Could not save changes" : "Could not reach the server", "error");
    return false;
  }

  revision++;
  patchAddress(address.id, { alias: alias.trim(), color });
  return true;
}

async function removeMail(id) {
  const res = await post("/delete-email", { email: id });
  if (res?.status === 401) {
    sessionExpired();
    return false;
  }
  return Boolean(res?.ok);
}

export async function deleteMail(address, id) {
  revision++;
  if (!(await removeMail(id))) return toast("Could not delete the message", "error");
  patchAddress(address.id, { mails: address.mails.filter((m) => m.id !== id) });
  if (get(selectedMailId) === id) selectedMailId.set(null);
}

export async function clearAddress(address) {
  revision++;
  const results = await Promise.all(address.mails.map((m) => removeMail(m.id)));
  if (results.includes(false)) toast("Some messages could not be deleted", "error");
  selectedMailId.set(null);
  await refreshAddress(address);
}
