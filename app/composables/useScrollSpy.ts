// Returns the id of the section currently under the top third of the viewport.
export function useScrollSpy(ids: string[]) {
  const active = ref("");
  let observer: IntersectionObserver | undefined;

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) active.value = e.target.id;
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
  });
  onBeforeUnmount(() => observer?.disconnect());

  return active;
}
