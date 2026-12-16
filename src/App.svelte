<script>
    import DocumentSection from "./lib/components/document/DocumentSection.svelte";
    import EditorAside from "./lib/components/editor/EditorAside.svelte";
</script>

<EditorAside />
<DocumentSection />
<p class="mobile-notice">This app is not available on mobile. <br/> Please use a desktop browser.</p>

<style lang="scss">
    :global(#app) {
        width: 100%;
        height: 100svh;
        display: grid;
        grid-template-columns: auto 1fr;
        background-color: white;
    }

    .mobile-notice {
        display: none;
    }

    // shortcut: width-based, so a narrow desktop window gets the notice too.
    @media screen and (max-width: 48rem) {
        :global(#app) {
            display: grid;
            grid-template-columns: 1fr;
            place-items: center;
        }

        :global(#app > :not(.mobile-notice)) {
            display: none;
        }

        .mobile-notice {
            display: block;
            padding: 1.5rem;
            text-align: center;
        }
    }

    @media print {
        :global(#app) {
            display: block;
            height: auto;
            background: none;
        }
    }
</style>
