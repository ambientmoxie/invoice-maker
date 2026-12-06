<script>
    // The shell every action shares.
    let { label, onclick } = $props();
</script>

<button class="action" type="button" {onclick}>{label}</button>
