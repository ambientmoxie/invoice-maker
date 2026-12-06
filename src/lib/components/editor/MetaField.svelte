<script>
    import { invoice, setType } from "../../state/invoice.svelte.js";

    // Unique per instance, so the <label for> / <input id> pairs stay correct.
    const uid = $props.id();
</script>

<fieldset class="meta-field">
    <legend class="meta-field__legend">Document</legend>

    <!-- Not bind:group: switching type also renumbers, so it goes through setType. -->
    <div class="meta-field__types">
        <label class="meta-field__check">
            <input
                type="radio"
                name="{uid}-type"
                checked={invoice.type === "invoice"}
                onchange={() => setType("invoice")}
            />
            Invoice
        </label>
        <label class="meta-field__check">
            <input
                type="radio"
                name="{uid}-type"
                checked={invoice.type === "quote"}
                onchange={() => setType("quote")}
            />
            Quote
        </label>
    </div>

    <div class="meta-field__row">
        <div>
            <label class="meta-field__label" for="{uid}-number">Number</label>
            <!-- Text, not number: "0001" keeps its zeros, quotes are "1M4KZ3". -->
            <input
                class="meta-field__input"
                id="{uid}-number"
                type="text"
                placeholder="0001"
                bind:value={invoice.number}
            />
        </div>
        <div>
            <label class="meta-field__label" for="{uid}-date">Date</label>
            <input
                class="meta-field__input"
                id="{uid}-date"
                type="date"
                bind:value={invoice.date}
            />
        </div>
    </div>
</fieldset>

<style lang="scss">
    @use "variables" as *;

    .meta-field {
        width: 100%;
        border: 1px solid black;

        > *:not(:last-child) {
            margin-bottom: 0.5rem;
        }

        &__legend {
            font-weight: 700;
        }

        &__label {
            display: block;
            font-size: $ui-font-size;
            margin-bottom: 0.5rem;
        }

        &__input {
            width: 100%;
            height: $field-height;
            border: 1px solid black;
            border-radius: 0.3rem;
            background: transparent;
            padding: 0.3rem;
            color: $c-text;
            font-size: $ui-font-size;
            line-height: 1.3;

            &::placeholder {
                color: $c-muted;
            }

            // Chrome pads the date's calendar icon and edit fields on its own.
            &::-webkit-calendar-picker-indicator {
                margin-block: 0;
                padding: 0;
            }

            &::-webkit-datetime-edit,
            &::-webkit-datetime-edit-fields-wrapper {
                padding: 0;
            }
        }

        &__types,
        &__row {
            display: flex;
            gap: 1rem;
        }

        // Number and date share the width equally.
        &__row > * {
            flex: 1;
        }

        // A radio and its text read as one control.
        &__check {
            display: flex;
            align-items: center;
            font-size: $ui-font-size;
        }
    }
</style>
