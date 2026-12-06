<script>
    import MetaField from "./MetaField.svelte";
    import FromField from "./FromField.svelte";
    import ToField from "./ToField.svelte";
    import ObjectField from "./ObjectField.svelte";
    import ItemCollection from "./ItemCollection.svelte";
    import DailyRateField from "./DailyRateField.svelte";
    import NotesField from "./NotesField.svelte";
    import PaymentField from "./PaymentField.svelte";
    import ActionsBar from "../actions/ActionsBar.svelte";
</script>

<aside class="aside">
    <MetaField />
    <FromField />
    <ToField />
    <ObjectField />
    <ItemCollection />
    <PaymentField />
    <DailyRateField />
    <NotesField />
    <ActionsBar />
</aside>

<style lang="scss">
    .aside {
        height: 100%;
        padding: 1.5rem;
        max-width: 30rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        overflow-y: scroll;
    }

    // Screen-only. Lives here, not in _print.scss: Svelte scopes `.aside`, so a
    // global stylesheet can't reach it.
    @media print {
        .aside {
            display: none;
        }
    }
</style>
