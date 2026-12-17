<script>
  let { name, size = 16 } = $props();

  const paths = {
    plus: "M12 5v14M5 12h14",
    copy: "M9 9h11v11H9zM5 15H4V4h11v1",
    more: "M5 12h.01M12 12h.01M19 12h.01",
    trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
    back: "M15 18l-6-6 6-6",
    check: "M5 12.5l4.5 4.5L19 7",
    close: "M6 6l12 12M18 6 6 18",
    refresh: "M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5",
    pencil: "M4 20h4L19 9l-4-4L4 16v4z",
    signout: "M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10",
    inbox: "M3 13l3-8h12l3 8v6H3v-6zM3 13h5l1.5 2.5h5L16 13h5",
    chevron: "M6 9l6 6 6-6",
    external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
    github:
      "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22",
  };
</script>

<svg
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width={name === "more" ? 3 : 1.7}
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d={paths[name]} />
</svg>
