<script>
    import DownloadPdfAction from "./DownloadPdfAction.svelte";
    import SaveJsonAction from "./SaveJsonAction.svelte";
    import UploadJsonAction from "./UploadJsonAction.svelte";
    import UploadInfoAction from "./UploadInfoAction.svelte";
    import ResetAction from "./ResetAction.svelte";
</script>

<fieldset class="actions-bar">
    <legend class="actions-bar__legend">Actions</legend>

    <DownloadPdfAction />
    <SaveJsonAction />
    <UploadJsonAction />
    <UploadInfoAction />
    <ResetAction />
</fieldset>

<style lang="scss">
    // Layout only. Each action owns its own button and behaviour. No print
    // rule: the aside this lives in is already hidden when printing.
    .actions-bar {
        width: 100%;
        border: 1px solid black;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;

        &__legend {
            font-weight: 700;
        }
    }
</style>
