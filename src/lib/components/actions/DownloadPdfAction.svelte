<script>
    import ActionButton from "./ActionButton.svelte";
    import { invoice } from "../../state/invoice.svelte.js";
    import { formatDocCode } from "../../utils/filename.js";

    const docCode = $derived(formatDocCode(invoice));

    // No API names a printed PDF. Chrome seeds the filename from the document
    // title, so swap the title for the duration of the print.
    function downloadPdf() {
        const previous = document.title;
        document.title = docCode;

        // Restore on afterprint: Safari returns from window.print() before the
        // dialog is dismissed, so restoring inline would rename it mid-print.
        const restore = () => {
            document.title = previous;
            window.removeEventListener("afterprint", restore);
        };
        window.addEventListener("afterprint", restore);

        window.print();
    }
</script>

<ActionButton label="Download PDF" onclick={downloadPdf} />
