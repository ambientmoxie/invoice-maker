// Plain .js, no runes: these build ordinary objects. invoice.svelte.js is what
// wraps the result in $state.

// Local date parts, not toISOString(), which converts to UTC and would return
// yesterday east of Greenwich in the early hours.
function today() {
    const now = new Date();
    return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
    ].join("-");
}

// `id` keys the {#each}. Keying by index makes Svelte reuse the wrong DOM node
// when a middle row is removed.
export function makeItem() {
    return {
        // Not crypto.randomUUID(): it only exists on https/localhost, so the app
        // crashed when opened from a LAN IP. Only needs to be unique per list.
        id: Math.random().toString(36).slice(2),
        description: "",
        duration: "",
        unitPrice: 0,
        hasNote: false,
        note: "",
    };
}

// Generic placeholders. Your own details come from a profile loaded with the
// "Upload info" action (see profile.example.json), never from this file.
export function makeDefaultInvoice() {
    return {
        type: "invoice", // "invoice" | "quote"
        number: "0001",
        date: today(), // YYYY-MM-DD, the only format <input type="date"> takes

        from:
            "Nom du prestataire\n" +
            "Prestations\n" +
            "Adresse ligne 1\n" +
            "Adresse ligne 2\n" +
            "SIRET\n" +
            "TVA",

        to:
            "Nom du client\n" +
            "Adresse ligne 1\n" +
            "Adresse ligne 2\n" +
            "SIRET\n" +
            "TVA",

        object: "Lorem ipsum dolor sit amet",

        items: [makeItem()],

        paymentInfo:
            "Nom de la banque\n" +
            "BIC\n" +
            "IBAN",

        dailyRate: 0, // shown as the first line of the notes block when set

        notes:
            "Téléphone\n" +
            "Site web\n" +
            "Adresse e-mail",

        showTax: true,
        taxRate: 0.2, // 20% VAT
    };
}
