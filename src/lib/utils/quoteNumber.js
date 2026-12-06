// A short opaque reference for a quote, e.g. "1M4KZ3". Invoices are numbered
// sequentially for accounting; quotes get a hash so they don't leak a count.
// djb2 over a time seed, base36.
export function quoteNumber() {
    const now = new Date();

    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const yy = String(now.getFullYear()).slice(2);
    const min = String(now.getMinutes()).padStart(2, "0");
    const sec = String(now.getSeconds()).padStart(2, "0");

    const seed = min + dd + sec + mm + yy;

    let hash = 5381;
    for (let i = 0; i < seed.length; i++) {
        // >>> 0 keeps it unsigned, otherwise the output can carry a "-".
        hash = (((hash << 5) + hash + seed.charCodeAt(i)) >>> 0);
    }

    return hash.toString(36).toUpperCase();
}
