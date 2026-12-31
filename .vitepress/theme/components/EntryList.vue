<script setup>
import { computed, onMounted, ref } from "vue";
import { useData, withBase } from "vitepress";
import { data } from "./entries.data.mjs";

const { page, lang, theme } = useData();
const entries = computed(() => {
  const section = page.value.relativePath.replace(/\/index\.md$/, "");
  return data.filter((entry) => entry.section === section);
});

const mounted = ref(false);
onMounted(() => { mounted.value = true; });
const format = computed(() => new Intl.DateTimeFormat(lang.value, {
  ...theme.value.lastUpdated.formatOptions,
  timeZone: mounted.value ? undefined : "UTC",
}));
</script>

<template>
  <ul class="entries">
    <li v-for="entry in entries" :key="entry.url">
      <div class="heading">
        <a :href="withBase(entry.url)">{{ entry.title }}</a>
        <time v-if="entry.updated" :datetime="new Date(entry.updated).toISOString()">
          {{ theme.lastUpdated.text }} {{ format.format(entry.updated) }}{{ mounted ? "" : " UTC" }}
        </time>
      </div>
      <p v-if="entry.section.endsWith('/articles') && entry.description">{{ entry.description }}</p>
    </li>
  </ul>
</template>

<style scoped>
.vp-doc .entries {
  list-style: none;
  padding: 0;
}
.entries li {
  border-top: 1px solid var(--vp-c-divider);
  padding: 1.25rem 0;
}
.heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: .25rem 1rem;
}
.heading a {
  font-size: 1.2rem;
  font-weight: 600;
}
time {
  font-size: .875rem;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-2);
}
.entries p {
  margin: .5rem 0 0;
}
</style>
