import { makeDefaultInvoice, makeItem } from "./invoiceDefaults.js";

const STORAGE_KEY = "invoice-maker:v1";
const PROFILE_KEY = "invoice-maker:profile";
const PROFILE_TEXT_FIELDS = ["from", "paymentInfo", "notes"];

// Guards both entry points: localStorage and imported JSON. Merges onto a fresh
// default and coerces every value, so the rest of the app can trust the shape.
export function normalizeInvoice(data) {
    const base = makeDefaultInvoice();

    const invoice = {
        ...base,
        ...(data && typeof data === "object" ? data : {}),
    };

    invoice.items =
        Array.isArray(invoice.items) && invoice.items.length
            ? invoice.items.map((item) => ({
                  id: item?.id ?? crypto.randomUUID(),
                  description: item?.description ?? "",
                  duration: item?.duration ?? "",
                  unitPrice: Number(item?.unitPrice ?? 0),
                  hasNote: Boolean(item?.hasNote ?? false),
                  note: item?.note ?? "",
              }))
            : [makeItem()]; // the UI relies on at least one

    // Anything that isn't "quote" is an invoice. No third state.
    invoice.type = invoice.type === "quote" ? "quote" : "invoice";

    invoice.taxRate = Number(invoice.taxRate ?? base.taxRate);
    invoice.dailyRate = Number(invoice.dailyRate) || 0;
    invoice.showTax = Boolean(invoice.showTax);

    return invoice;
}

export function loadFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;

        return normalizeInvoice(JSON.parse(raw));
    } catch {
        // Corrupt JSON or storage blocked. Fall back to the default.
        return null;
    }
}

export function saveToStorage(value) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
        // Private mode or quota exceeded. Losing persistence beats throwing on
        // every keystroke.
    }
}

// Keeps only the sender's own fields, so a full exported invoice works as a
// profile too. Throws when nothing usable is in there.
export function pickProfile(data) {
    if (!data || typeof data !== "object") throw new Error("Not a profile");

    const profile = {};
    for (const key of PROFILE_TEXT_FIELDS) {
        if (typeof data[key] === "string") profile[key] = data[key];
    }
    const rate = Number(data.dailyRate);
    if (data.dailyRate != null && Number.isFinite(rate) && rate >= 0) {
        profile.dailyRate = rate;
    }

    if (!Object.keys(profile).length) throw new Error("Not a profile");
    return profile;
}

export function loadProfile() {
    try {
        const raw = localStorage.getItem(PROFILE_KEY);
        return raw ? pickProfile(JSON.parse(raw)) : {};
    } catch {
        return {};
    }
}

// Throws if storage is blocked: unlike the autosave, the user should know the
// profile did not stick.
export function saveProfile(profile) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}
