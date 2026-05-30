export function useScrollReveal() {
  const target = ref<HTMLElement | null>(null)
  const isVisible = ref(false)
  const prefersReducedMotion = usePreferredReducedMotion()

  const { stop } = useIntersectionObserver(
    target,
    ([entry]) => {
      if (entry?.isIntersecting) {
        isVisible.value = true
        stop()
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  )

  const revealClass = computed(() => {
    if (prefersReducedMotion.value) return 'opacity-100 translate-y-0'
    return isVisible.value
      ? 'opacity-100 translate-y-0 transition-all duration-700 ease-out'
      : 'opacity-0 translate-y-6'
  })

  return { target, isVisible, revealClass, prefersReducedMotion }
}
