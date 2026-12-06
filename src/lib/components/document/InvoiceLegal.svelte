<script>
    import { invoice } from "../../state/invoice.svelte.js";
</script>

<div class="invoice-legal">
    {#if invoice.type === "quote"}
        Le présent devis détaille l’ensemble des prestations que le prestataire
        s’engage à réaliser pour le client. Toute demande complémentaire fera
        l’objet d’un nouveau devis ou d’un avenant. Le présent devis est valable
        pendant 7 jours à compter de sa date d’émission et, une fois accepté par
        le client, vaut contrat. En cas de résiliation par le client, les
        prestations déjà réalisées restent dues. En cas de désistement total ou
        partiel après acceptation du devis, une indemnité correspondant à 20 %
        du montant des prestations non réalisées sera facturée. Les factures
        sont payables dans un délai de 30 jours, sans escompte en cas de
        paiement anticipé. Tout retard de paiement entraînera automatiquement,
        sans mise en demeure préalable, l’application d’intérêts calculés sur la
        base du taux de refinancement de la Banque centrale européenne majoré de
        10 points, ainsi qu’une indemnité forfaitaire de 40 euros pour frais de
        recouvrement. Les droits d’exploitation de l’œuvre sont accordés
        exclusivement dans les limites prévues par le présent devis et
        uniquement après paiement intégral des sommes dues. Toute utilisation
        non prévue est interdite sans autorisation écrite préalable du
        prestataire.
    {:else}
        La présente facture est payable dans un délai de 30 jours à compter de
        sa date d’émission. Tout retard de paiement entraînera automatiquement,
        sans mise en demeure préalable, l’application d’intérêts calculés sur la
        base du taux de refinancement de la Banque centrale européenne majoré de
        10 points, ainsi qu’une indemnité forfaitaire de 40 euros pour frais de
        recouvrement. Les droits d’exploitation de l’œuvre sont accordés
        exclusivement dans les limites prévues par le devis correspondant et
        uniquement après paiement intégral des sommes dues. Le prestataire
        demeure propriétaire de l’œuvre jusqu’au règlement complet, et toute
        utilisation non prévue est interdite sans autorisation écrite préalable.
    {/if}
</div>

<style lang="scss">
    @use "variables" as *;

    .invoice-legal {
        // Pins the legal text to the bottom of the page column.
        margin-top: auto;
        font-size: 0.85em;
        color: $c-doc-rule;
    }
</style>
