// "2026-07-12" -> "12/07/2026". Sliced, not parsed: `new Date(iso)` reads a bare
// YYYY-MM-DD as UTC midnight and can render the day before in a negative offset.
export function formatDate(iso) {
    if (!iso) return "";

    const [year, month, day] = String(iso).split("-");
    if (!year || !month || !day) return "";

    return `${day}/${month}/${year}`;
}
