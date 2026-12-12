import { ref, watchEffect } from 'vue'

/* ---------- Motion preferences ---------- */
export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/* ---------- Theme ---------- */
function readSavedTheme() {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

const saved = readSavedTheme()

// Read the saved preference before the first paint so the correct theme is
// applied in a single pass (no dark -> light flash on load).
export const isDark = ref(saved ? saved === 'dark' : true)

export function applyTheme() {
  const root = document.documentElement
  root.classList.toggle('dark', isDark.value)
  root.style.colorScheme = isDark.value ? 'dark' : 'light'
}

watchEffect(applyTheme)

export function initTheme() {
  applyTheme()
}

export function toggleTheme() {
  isDark.value = !isDark.value
  try {
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  } catch {
    /* storage unavailable (private mode) — theme still applies for this session */
  }
}

/* ---------- Reveal on scroll ---------- */
export const vReveal = {
  mounted(el, binding) {
    const delay = binding.value && binding.value.delay
    el.classList.add('reveal')

    // Never leave content invisible when it cannot be animated.
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }

    if (delay) el.style.transitionDelay = `${delay}ms`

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

  const stop = () => {
    if (raf !== null) cancelAnimationFrame(raf)
    raf = null
  }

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
    stop()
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
      else raf = null
    }
    tick()
  }

  return { scrambleTo, stop }
}
