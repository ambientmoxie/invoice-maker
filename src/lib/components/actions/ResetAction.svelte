<script>
    import ActionButton from "./ActionButton.svelte";
    import { resetInvoice } from "../../state/invoice.svelte.js";

    // The save effect fires on any change, so this overwrites localStorage too.
    // No undo, hence the confirm.
    function reset() {
        if (confirm("Reset the invoice? Everything you've entered will be lost."))
            resetInvoice();
    }
</script>

<ActionButton label="Reset Document" onclick={reset} />
