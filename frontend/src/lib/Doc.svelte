<script>
  let { title, lede = "", updated = "", sections = [], children } = $props();

  function slug(text) {
    return text.toLowerCase().replace(/^\d+(\.\d+)*\.?\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
</script>

<article class="container doc">
  <header class="doc-head">
    <h1>{title}</h1>
    {#if lede}<p class="lede">{lede}</p>{/if}
    {#if updated}<p class="updated">Last updated {updated}</p>{/if}
  </header>

  <div class="doc-body" class:with-toc={sections.length > 3}>
    {#if sections.length > 3}
      <nav class="toc" aria-label="On this page">
        <div class="toc-title">On this page</div>
        <ol>
          {#each sections as section}
            <li><a href="#{slug(section.heading)}" onclick={(e) => { e.preventDefault(); document.getElementById(slug(section.heading))?.scrollIntoView(); }}>{section.heading.replace(/^\d+\.\s*/, "")}</a></li>
          {/each}
        </ol>
      </nav>
    {/if}

    <div class="prose">
      {#each sections as section}
        <section id={slug(section.heading)}>
          <h2>{section.heading}</h2>
          {#each section.body as block}
            {#if typeof block === "string"}
              <p>{block}</p>
            {:else if block.h}
              <h3>{block.h}</h3>
            {:else if block.ul}
              <ul>
                {#each block.ul as item}<li>{item}</li>{/each}
              </ul>
            {:else if block.dl}
              <dl>
                {#each block.dl as [term, desc]}
                  <div><dt>{term}</dt><dd>{desc}</dd></div>
                {/each}
              </dl>
            {:else if block.note}
              <p class="note">{block.note}</p>
            {/if}
          {/each}
        </section>
      {/each}
      {@render children?.()}
    </div>
  </div>
</article>

<style>
  .doc {
    padding-top: 64px;
    padding-bottom: 96px;
  }

  .doc-head {
    max-width: 720px;
    padding-bottom: 32px;
    margin-bottom: 40px;
    border-bottom: 1px solid var(--line);
  }

  h1 {
    font-size: clamp(28px, 4vw, 38px);
    font-weight: 600;
    letter-spacing: -0.025em;
    line-height: 1.15;
  }

  .lede {
    margin-top: 12px;
    font-size: 17px;
    color: var(--text-2);
  }

  .updated {
    margin-top: 12px;
    font-size: 13px;
    color: var(--text-3);
  }

  .doc-body.with-toc {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 64px;
  }

  .toc {
    position: sticky;
    top: calc(var(--header-h) + 32px);
    align-self: start;
    font-size: 13.5px;
  }

  .toc-title {
    margin-bottom: 10px;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--text-3);
  }

  .toc ol {
    display: grid;
    gap: 2px;
    border-left: 1px solid var(--line);
  }

  .toc a {
    display: block;
    padding: 4px 0 4px 14px;
    margin-left: -1px;
    border-left: 1px solid transparent;
    color: var(--text-2);
    text-decoration: none;
  }

  .toc a:hover {
    color: var(--text);
    border-left-color: var(--text-3);
  }

  .prose {
    max-width: 680px;
  }

  section + section {
    margin-top: 40px;
  }

  .prose h2 {
    margin-bottom: 12px;
    font-size: 19px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .prose h3 {
    margin: 20px 0 8px;
    font-size: 15px;
    font-weight: 600;
  }

  .prose p,
  .prose li,
  .prose dd {
    color: var(--text-2);
  }

  .prose p + p,
  .prose p + ul,
  .prose ul + p,
  .prose p + dl {
    margin-top: 12px;
  }

  .prose ul {
    display: grid;
    gap: 6px;
  }

  .prose ul li {
    position: relative;
    padding-left: 18px;
  }

  .prose ul li::before {
    content: "";
    position: absolute;
    left: 2px;
    top: 0.72em;
    width: 6px;
    height: 1px;
    background: var(--text-3);
  }

  dl {
    display: grid;
    border-top: 1px solid var(--line);
  }

  dl div {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 16px;
    padding: 14px 0;
    border-bottom: 1px solid var(--line);
  }

  dt {
    font-weight: 500;
  }

  .note {
    margin-top: 12px;
    padding: 12px 14px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    font-size: 14px;
  }

  @media (max-width: 860px) {
    .doc-body.with-toc {
      display: block;
    }

    .toc {
      display: none;
    }

    dl div {
      grid-template-columns: 1fr;
      gap: 4px;
    }
  }
</style>
