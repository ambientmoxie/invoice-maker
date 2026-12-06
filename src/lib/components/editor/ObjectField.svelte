<script>
    import { invoice } from "../../state/invoice.svelte.js";
</script>

<fieldset class="object-field">
    <legend class="object-field__legend">Subject</legend>

    <input
        class="object-field__input"
        type="text"
        placeholder="Website redesign"
        bind:value={invoice.object}
    />
</fieldset>

<style lang="scss">
    @use "variables" as *;

    // Single-line input, so the fieldset just hugs one row of text.
    .object-field {
        width: 100%;
        border: 1px solid black;

        &__legend {
            font-weight: 700;
        }

        // An input would otherwise size itself from its `size` attribute
        // (~20 characters) rather than from the fieldset.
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
