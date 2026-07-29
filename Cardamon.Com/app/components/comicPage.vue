<script setup lang="ts">
import { createMangaViewer } from "@yui540/comimi";

const viewer = createMangaViewer(document.querySelector("#viewer")!, {
  manga: {
    id: "sample",
    title: "poop",
    author: "yui540",
    pages: [
      { id: "p0", type: "image", src: "/pages/0.webp" },
      { id: "p1", type: "image", src: "/pages/1.webp" },
      { id: "p2", type: "image", src: "/pages/2.webp" }
    ]
  },
  locale: "en",
  settings: {
    layoutMode: "inline",
    readingDirection: "rtl",
    hasCover: true
  },
  events: {
    pageChange: ({ pageIndex }) => console.log("page", pageIndex + 1)
  }
});

viewer.nextPage();
viewer.goToPage(10);
viewer.destroy();
</script>