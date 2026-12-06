<script>
    import DocumentSection from "./lib/components/document/DocumentSection.svelte";
    import EditorAside from "./lib/components/editor/EditorAside.svelte";
</script>

<EditorAside />
<DocumentSection />

<style lang="scss">
    :global(#app) {
        width: 100%;
        height: 100svh;
        display: grid;
        grid-template-columns: auto 1fr;
        background-color: white;
    }

    @media print {
        :global(#app) {
            display: block;
            height: auto;
            background: none;
        }
    }
</style>
