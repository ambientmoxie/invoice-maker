<script>
    import { isFlat, linePrice } from "../../state/invoice.svelte.js";

    // $bindable not to reassign `item`, but to declare that this component
    // writes to it. Without it, mutating a prop trips ownership_invalid_mutation.
    let { item = $bindable(), removable = true, onRemove } = $props();

    // Unique per instance: many of these render at once, ids must not collide.
    const uid = $props.id();

    // With a duration the price comes from the daily rate, so it is shown, not edited.
    const flat = $derived(isFlat(item));
</script>

<fieldset class="item-field">
    <legend class="item-field__legend">Item</legend>

    <label class="item-field__label" for="{uid}-description">Description</label>
    <textarea
        class="item-field__input"
        id="{uid}-description"
        bind:value={item.description}
    ></textarea>

    <div class="item-field__numbers">
        <div class="item-field__group">
            <label class="item-field__label" for="{uid}-duration"
                >Duration</label
            >
            <input
                class="item-field__input"
                id="{uid}-duration"
                type="number"
                inputmode="decimal"
                step="0.5"
                min="0"
                placeholder="0"
                bind:value={item.duration}
            />
        </div>

        <!-- Number, so bind:value yields a real Number for the totals. -->
        <div class="item-field__group">
            <label class="item-field__label" for="{uid}-price">Price</label>
            <input
                class="item-field__input"
                id="{uid}-price"
                type="number"
                inputmode="decimal"
                min="0"
                step="0.01"
                placeholder="0"
                disabled={!flat}
                bind:value={
                    () => (flat ? item.unitPrice : linePrice(item)),
                    (v) => (item.unitPrice = v)
                }
            />
        </div>
    </div>

    <label class="item-field__check">
        <input type="checkbox" bind:checked={item.hasNote} />
        Note
    </label>

    {#if item.hasNote}
        <textarea
            class="item-field__input"
            id="{uid}-note"
            placeholder="Detail shown on the next page"
            bind:value={item.note}
        ></textarea>
    {/if}

    {#if removable}
        <button class="item-field__remove" type="button" onclick={onRemove}>
            Remove
        </button>
    {/if}
</fieldset>

<style lang="scss">
    @use "variables" as *;

    .item-field {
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

        // Shared by every input and textarea. The explicit width pins the
        // horizontal axis, leaving `field-sizing: content` (see _reset.scss)
        // to drive the textareas' height alone.
        &__input {
            width: 100%;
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

            // Single-line fields share one height; textareas grow instead.
            &:not(textarea) {
                height: $field-height;
            }
        }

        // Duration and price side by side, sharing the width equally.
        &__numbers {
            display: flex;
            gap: 1rem;

            > * {
                flex: 1;
            }
        }

        // The checkbox and its text read as one control.
        &__check {
            display: flex;
            align-items: center;
            font-size: $ui-font-size;
        }
    }
</style>
