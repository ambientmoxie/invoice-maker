<script>
    import { invoice } from "../../state/invoice.svelte.js";
</script>

<div class="invoice-recipient">
    <span class="invoice-recipient__label">Destinataire :</span>
    <div class="invoice-recipient__body">{invoice.to}</div>
</div>

<style lang="scss">
    .invoice-recipient {
        &__label {
            display: block;
        }

        // From a <textarea>, so it carries newlines HTML would collapse.
        &__body {
            white-space: pre-line;
        }
    }
</style>
