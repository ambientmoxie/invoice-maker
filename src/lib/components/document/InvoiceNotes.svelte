<script>
    import { invoice, annotate } from "../../state/invoice.svelte.js";

    // Same numbering as the page 1 references, from one source.
    const notes = $derived(annotate(invoice.items).filter((item) => item.hasNote));
</script>

<ul class="invoice-notes">
    {#each notes as item (item.id)}
        <li class="invoice-notes__item">
            <span class="invoice-notes__index">({item.noteIndex})</span>
            <div class="invoice-notes__body">
                <div class="invoice-notes__desc">
                    {item.description || "Vide"}
                </div>
                <div class="invoice-notes__text">{item.note}</div>
            </div>
        </li>
    {/each}
</ul>

<style lang="scss">
    @use "variables" as *;

    .invoice-notes {
        list-style: none;
        margin: 0;
        padding: 0;

        display: flex;
        flex-direction: column;
        gap: $page-gutter;

        &__item {
            display: flex;
        }

        &__index {
            color: $c-doc-rule;
            margin-right: 5mm;
        }

        &__body {
            display: flex;
            flex-direction: column;
            gap: 2mm;
        }

        // From a <textarea>, so it carries newlines HTML would collapse.
        &__text {
            color: $c-doc-note;
            white-space: pre-line;
        }
    }
</style>
