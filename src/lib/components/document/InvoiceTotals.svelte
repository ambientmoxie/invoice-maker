<script>
    import { invoice, linePrice } from "../../state/invoice.svelte.js";
    import { formatMoney } from "../../utils/money.js";

    // Duration is informational: the subtotal is the sum of the prices.
    const subtotal = $derived(
        invoice.items.reduce((sum, item) => sum + linePrice(item), 0),
    );

    const taxTotal = $derived(
        invoice.showTax ? subtotal * (Number(invoice.taxRate) || 0) : 0,
    );

    const total = $derived(subtotal + taxTotal);

    const taxPercent = $derived(Math.round((invoice.taxRate ?? 0) * 100));
</script>

<div class="invoice-totals">
    <div class="invoice-totals__stack">
        <div class="invoice-totals__line">
            <span>Sous-total</span>
            <span>{formatMoney(subtotal)}</span>
        </div>

        {#if invoice.showTax}
            <div class="invoice-totals__line">
                <span>TVA ({taxPercent}%)</span>
                <span>{formatMoney(taxTotal)}</span>
            </div>
        {/if}

        <div class="invoice-totals__line">
            <span>Total</span>
            <span>{formatMoney(total)}</span>
        </div>
    </div>
</div>

<style lang="scss">
    @use "variables" as *;

    .invoice-totals {
        display: grid;
        grid-template-columns: repeat(8, 1fr);
        gap: $page-gutter;

        // Sits under the Duration and Price columns of the items grid.
        &__stack {
            grid-column: 6 / -1;
            display: grid;
        }

        &__line {
            display: flex;
            justify-content: space-between;
        }
    }
</style>
