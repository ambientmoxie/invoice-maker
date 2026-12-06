<script>
    import { invoice } from "../../state/invoice.svelte.js";
    import { formatMoney } from "../../utils/money.js";

    // One block, so the rate sits right above the notes as before.
    const notes = $derived(
        [
            invoice.dailyRate ? `Prix journalier : ${formatMoney(invoice.dailyRate)}` : "",
            invoice.notes,
        ]
            .filter(Boolean)
            .join("\n"),
    );

    const hasNotes = $derived(invoice.items.some((item) => item.hasNote));
</script>

<footer class="invoice-footer">
    <div class="invoice-footer__block">{invoice.paymentInfo}</div>

    <div class="invoice-footer__block">{notes}</div>

    {#if hasNotes}
        <div class="invoice-footer__block">
            Les lignes suivies d’un renvoi sont détaillées en page suivante
        </div>
    {/if}
</footer>

<style lang="scss">
    .invoice-footer {
        // Pins the footer to the bottom of the page column.
        margin-top: auto;

        // From <textarea>s, so they carry newlines HTML would collapse.
        &__block {
            white-space: pre-line;

            &:not(:last-child) {
                margin-bottom: 4mm;
            }
        }
    }
</style>
