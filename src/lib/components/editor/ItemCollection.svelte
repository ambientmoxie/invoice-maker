<script>
    import ItemField from "./ItemField.svelte";
    import { invoice, addItem, removeItem } from "../../state/invoice.svelte.js";
</script>

<div class="item-collection">
    <ul class="item-collection__list">
        {#each invoice.items as item, index (item.id)}
            <li class="item-collection__row">
                <!-- bind: because ItemField writes back into the row it is given. -->
                <ItemField
                    bind:item={invoice.items[index]}
                    removable={invoice.items.length > 1}
                    onRemove={() => removeItem(item.id)}
                />
            </li>
        {/each}
    </ul>

    <button class="item-collection__add" type="button" onclick={addItem}>
        Add Item
    </button>
</div>

<style lang="scss">
    .item-collection {
        display: flex;
        flex-direction: column;
        gap: 1rem;

        &__list {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
    }
</style>
