<script>
    import { invoice } from "../../state/invoice.svelte.js";
</script>

<fieldset class="payment-field">
    <legend class="payment-field__legend">Payment</legend>

    <textarea
        class="payment-field__input"
        placeholder={"IBAN\nBIC\nPayment terms"}
        bind:value={invoice.paymentInfo}
    ></textarea>
</fieldset>

<style lang="scss">
    @use "variables" as *;

    // No fixed height: the fieldset hugs the textarea, which sizes itself.
    .payment-field {
        width: 100%;
        border: 1px solid black;

        &__legend {
            font-weight: 700;
        }

        // The explicit width pins the horizontal axis, leaving
        // `field-sizing: content` (see _reset.scss) to drive the height alone.
        &__input {
            width: 100%;
            border: 0; // the border belongs to the fieldset
            background: transparent;
            padding: 0.3rem;
            color: $c-text;
            font-size: $ui-font-size;
            line-height: 1.3;

            &::placeholder {
                color: $c-muted;
            }
        }
    }
</style>
