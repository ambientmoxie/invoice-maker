<script>
    import ActionButton from "./ActionButton.svelte";
    import { importInvoice } from "../../state/invoice.svelte.js";

    // A <button> can't open a file picker, so it clicks a hidden input.
    let fileInput;

    async function handleUpload(event) {
        // Captured up front: currentTarget is nulled once the event finishes
        // dispatching, and this handler awaits.
        const input = event.currentTarget;

        const file = input.files?.[0];
        if (!file) return;

        try {
            await importInvoice(file);
        } catch {
            alert("That file isn't a valid invoice JSON.");
        }

        // Cleared, otherwise picking the same file twice fires no change event
        // the second time and the import silently fails.
        input.value = "";
    }
</script>

<ActionButton label="Upload JSON" onclick={() => fileInput.click()} />

<input
    type="file"
    accept="application/json,.json"
    bind:this={fileInput}
    onchange={handleUpload}
    hidden
/>
