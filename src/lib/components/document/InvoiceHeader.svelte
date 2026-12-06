<script>
    import { invoice } from "../../state/invoice.svelte.js";
    import { formatDate } from "../../utils/date.js";

    const label = $derived(invoice.type === "quote" ? "Devis" : "Facture");
</script>

<header class="invoice-header">
    <div class="invoice-header__sender">{invoice.from}</div>

    <div class="invoice-header__meta">
        <div class="invoice-header__line">
            {label} n° : <span>{invoice.number}</span>
        </div>
        <div class="invoice-header__line">
            Date : <span>{formatDate(invoice.date)}</span>
        </div>
    </div>
</header>

<style lang="scss">
    @use "variables" as *;

    .invoice-header {
        display: grid;
        grid-template-columns: repeat(8, 1fr);
        gap: $page-gutter;

        &__sender {
            grid-column: 1 / 6;

            // From a <textarea>, so it carries newlines HTML would collapse.
            white-space: pre-line;
        }

        &__meta {
            grid-column: 6 / 9;
        }
    }
</style>
