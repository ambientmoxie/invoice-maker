<script>
    import { invoice } from "../../state/invoice.svelte.js";
</script>

<fieldset class="notes-field">
    <legend class="notes-field__legend">Notes</legend>

    <textarea
        class="notes-field__input"
        placeholder="Anything the client should know"
        bind:value={invoice.notes}
    ></textarea>
</fieldset>

<style lang="scss">
    @use "variables" as *;

    // No fixed height: the fieldset hugs the textarea, which sizes itself.
    .notes-field {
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
