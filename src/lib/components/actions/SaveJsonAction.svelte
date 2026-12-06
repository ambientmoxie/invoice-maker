<script>
    import ActionButton from "./ActionButton.svelte";
    import { invoice } from "../../state/invoice.svelte.js";
    import { formatDocCode } from "../../utils/filename.js";

    const docCode = $derived(formatDocCode(invoice));

    function saveJson() {
        // $state.snapshot unwraps the proxy. Never stringify a proxy directly.
        const json = JSON.stringify($state.snapshot(invoice), null, 2);
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = `${docCode}.json`;
        link.click();

        // Next tick, not immediately: the browser reads the URL after the click
        // is dispatched, and revoking early hands the user an empty file.
        setTimeout(() => URL.revokeObjectURL(url), 0);
    }
</script>

<ActionButton label="JSON snapshot" onclick={saveJson} />
