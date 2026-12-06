<script>
    import InvoiceHeader from "./InvoiceHeader.svelte";
    import InvoiceRecipient from "./InvoiceRecipient.svelte";
    import InvoiceObject from "./InvoiceObject.svelte";
    import InvoiceItems from "./InvoiceItems.svelte";
    import InvoiceTotals from "./InvoiceTotals.svelte";
    import InvoiceFooter from "./InvoiceFooter.svelte";
    import InvoiceNotes from "./InvoiceNotes.svelte";
    import InvoiceLegal from "./InvoiceLegal.svelte";
</script>

<section class="document-section" lang="fr">
    <!-- The scale lives on the wrapper, never on the page: transform is purely
         visual, so the page keeps its true 210x297mm geometry. -->
    <div class="document-section__viewport">
        <article class="document-section__page">
            <InvoiceHeader />
            <InvoiceRecipient />
            <InvoiceObject />
            <InvoiceItems />
            <InvoiceTotals />
            <InvoiceFooter />
        </article>

        <article class="document-section__page">
            <InvoiceNotes />
            <InvoiceLegal />
        </article>
    </div>
</section>

<style lang="scss">
    @use "variables" as *;

    .document-section {
        overflow: auto;
        display: flex;
        justify-content: center;
        align-items: flex-start;

        &__viewport {
            --scale: 0.8;

            transform: scale(var(--scale));
            transform-origin: top center;
            padding: 10rem 2rem;
            display: flex;
            flex-direction: column;
            gap: 2rem;
        }

        &__page {
            width: $page-width;
            height: $page-height;
            padding: $page-padding;
            flex-shrink: 0; // never squeeze the sheet off A4

            background: #fff;
            border: 1px solid $c-border;

            font-family: $font-doc;
            font-size: $doc-font-size;

            // margin-top: auto on the footer and the legal text pins them to the
            // bottom of this column.
            display: flex;
            flex-direction: column;
            gap: $page-gutter;
            overflow: hidden;

            line-height: $doc-line-height;
        }
    }

    @media print {
        .document-section {
            overflow: visible;

            &__viewport {
                // Screen-only affordances. The sheet prints raw.
                transform: none;
                padding: 0;
                gap: 0;
            }

            &__page {
                border: none;
                break-after: page; // the browser paginates, we don't
            }
        }
    }
</style>
