<script>
    import { invoice, annotate, isFlat, linePrice } from "../../state/invoice.svelte.js";
    import { formatMoney } from "../../utils/money.js";

    const rows = $derived(annotate(invoice.items));
</script>

<main class="invoice-items">
    <header class="invoice-items__header">
        <div class="invoice-items__col invoice-items__col--desc">Description</div>
        <div class="invoice-items__col invoice-items__col--dur">Durée</div>
        <div class="invoice-items__col invoice-items__col--price">Prix</div>
    </header>

    <ul class="invoice-items__list">
        {#each rows as item (item.id)}
            <li class="invoice-items__row">
                <div class="invoice-items__col invoice-items__col--desc">
                    <!-- data-note-index paints the "(1)" via ::after -->
                    <span
                        data-note-index={item.noteIndex
                            ? `(${item.noteIndex})`
                            : undefined}
                    >
                        {item.description || "Vide"}
                    </span>
                </div>
                <div
                    class="invoice-items__col invoice-items__col--dur"
                    class:invoice-items__col--flat={isFlat(item)}
                >
                    <span>{isFlat(item) ? "Fixe" : item.duration}</span>
                </div>
                <div class="invoice-items__col invoice-items__col--price">
                    <span>{formatMoney(linePrice(item))}</span>
                </div>
            </li>
        {/each}
    </ul>
</main>

<style lang="scss">
    @use "variables" as *;

    .invoice-items {
        --list-gap: 3mm;

        &__header,
        &__row {
            display: grid;
            grid-template-columns: repeat(8, 1fr);
            gap: $page-gutter;
        }

        // Unit suffix after each duration; the header row and "Fixe" get none.
        &__row .invoice-items__col--dur:not(.invoice-items__col--flat)::after {
            content: "jrs";
            position: absolute;
            margin-left: 1rem;
        }

        &__header {
            border-bottom: 1px dashed $c-doc-rule;
            padding-bottom: var(--list-gap);
            margin-bottom: var(--list-gap);
        }

        &__list {
            list-style: none;
            line-height: normal;
            margin: 0;
            padding: 0 0 var(--list-gap);
            border-bottom: 1px dashed $c-doc-rule;

            display: flex;
            flex-direction: column;
            gap: 2mm;
        }

        &__col {
            span {
                position: relative;
            }

            &--desc {
                grid-column: 1 / 6;

                // The reference hangs in the gutter, outside the column.
                span[data-note-index]::after {
                    content: attr(data-note-index);
                    position: absolute;
                    right: -5mm;
                    font-size: 0.65em;
                }
            }

            &--dur {
                grid-column: 6 / 7;
            }

            &--price {
                grid-column: 7 / 9;
                text-align: end;
            }
        }
    }
</style>
