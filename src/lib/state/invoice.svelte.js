import { makeDefaultInvoice, makeItem } from "./invoiceDefaults.js";
import {
    loadFromStorage,
    loadProfile,
    normalizeInvoice,
    pickProfile,
    saveProfile,
    saveToStorage,
} from "./invoiceStorage.js";
import { quoteNumber } from "../utils/quoteNumber.js";

// The repo's placeholders, overridden by the profile saved with "Upload info".
function freshInvoice() {
    return { ...makeDefaultInvoice(), ...loadProfile() };
}

export const invoice = $state(loadFromStorage() ?? freshInvoice());

// $effect.root because this effect has no owning component to be cleaned up
// with. $state.snapshot reads every field, so any edit re-runs the save.
$effect.root(() => {
    $effect(() => {
        saveToStorage($state.snapshot(invoice));
    });
});

// Numbers only the items that carry a note, so items 1 and 3 read (1) and (2).
// The index is a running count, not the array position.
export function annotate(items) {
    let n = 0;

    return items.map((item) => ({
        ...item,
        noteIndex: item.hasNote ? ++n : null,
    }));
}

// A line with a duration bills at the daily rate; without one it is a flat
// fee ("Fixe") whose price is typed by hand. Rounded to the cent.
export function isFlat(item) {
    return !(Number(item.duration) > 0);
}

export function linePrice(item) {
    const price = isFlat(item)
        ? Number(item.unitPrice) || 0
        : Number(item.duration) * invoice.dailyRate;
    return Math.round(price * 100) / 100;
}

export function addItem() {
    invoice.items.push(makeItem());
}

// The document always keeps at least one line.
export function removeItem(id) {
    if (invoice.items.length <= 1) return;

    const index = invoice.items.findIndex((item) => item.id === id);
    if (index !== -1) invoice.items.splice(index, 1);
}

// Renumbers on switch: a quote gets a fresh hash, an invoice gets a blank for
// you to fill in, since invoice numbering is sequential.
export function setType(type) {
    const next = type === "quote" ? "quote" : "invoice";
    if (next === invoice.type) return;

    invoice.type = next;
    invoice.number = next === "quote" ? quoteNumber() : "";
}

// Mutated, not reassigned: components already hold a reference to `invoice`.
export function resetInvoice() {
    Object.assign(invoice, freshInvoice());
}

// Throws on unparseable JSON, so the caller can tell the user.
export async function importInvoice(file) {
    if (!file) return;

    const data = JSON.parse(await file.text());
    Object.assign(invoice, normalizeInvoice(data));
}

// Saved apart from the invoice, so Reset and new invoices keep it. Throws on
// unparseable JSON or a file with no profile fields, so the caller can tell the user.
export async function importProfile(file) {
    if (!file) return;

    const profile = pickProfile(JSON.parse(await file.text()));
    saveProfile(profile);
    Object.assign(invoice, profile);
}
