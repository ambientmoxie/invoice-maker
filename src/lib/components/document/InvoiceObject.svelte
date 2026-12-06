<script>
    import { invoice } from "../../state/invoice.svelte.js";
</script>

<div class="invoice-object">
    <span class="invoice-object__label">Objet :</span>
    <span class="invoice-object__body">{invoice.object}</span>
</div>
