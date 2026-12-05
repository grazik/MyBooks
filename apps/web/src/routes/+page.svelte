<script lang="ts">
    import type {PageProps} from "./$types";
    import {formatDate} from '#lib/scalars/DateTime.ts'

    const { data }: PageProps = $props();

    console.log(data.books)
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

{#await data.books}
    <p>data loading</p>
{:then books}
    {#each books as book (book.id)}
        <p>title {book.title}</p>
        <p>created at {formatDate(book.createdAt)}</p>
        <p>id {book.id}</p>
    {/each}
{:catch error}
    <p>ERROR {error}</p>
{/await}
