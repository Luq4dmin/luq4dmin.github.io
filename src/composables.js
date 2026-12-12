import { ref, watchEffect } from 'vue'

/* ---------- Theme ---------- */
export const isDark = ref(true)

watchEffect(() => {
  document.documentElement.classList.toggle('dark', isDark.value)
})

export function initTheme() {
  const saved = localStorage.getItem('theme')
  isDark.value = saved ? saved === 'dark' : true
}

export function toggleTheme() {
  isDark.value = !isDark.value
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

/* ---------- Reveal on scroll ---------- */
export const vReveal = {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value && binding.value.delay) {
      el.style.transitionDelay = `${binding.value.delay}ms`
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.12 }
    )
    io.observe(el)
    el._io = io
  },
  unmounted(el) {
    el._io && el._io.disconnect()
  },
}

/* ---------- Scramble text effect ---------- */
const GLYPHS = '!<>-_\\/[]{}—=+*^?#________'

export function useScramble(targetRef) {
  let frame = 0
  let raf = null
  const scrambleTo = (text) => {
    const from = targetRef.value || ''
    const length = Math.max(from.length, text.length)
    const queue = []
    for (let i = 0; i < length; i++) {
      queue.push({
        from: from[i] || '',
        to: text[i] || '',
        start: Math.floor(Math.random() * 30),
        end: Math.floor(Math.random() * 30) + 30,
      })
    }
    cancelAnimationFrame(raf)
    frame = 0
    const tick = () => {
      let out = ''
      let done = 0
      for (const q of queue) {
        if (frame >= q.end) { done++; out += q.to }
        else if (frame >= q.start) {
          out += `<span class="text-accent">${GLYPHS[Math.floor(Math.random() * GLYPHS.length)]}</span>`
        } else out += q.from
      }
      targetRef.value = out
      if (done < queue.length) { frame++; raf = requestAnimationFrame(tick) }
    }
    tick()
  }
  return { scrambleTo }
}
