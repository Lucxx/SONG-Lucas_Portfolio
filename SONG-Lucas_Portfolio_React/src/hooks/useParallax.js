import { useEffect } from 'react';

// Parallaxe du fond : on convertit le scroll en une valeur --p (0 -> 1)
// avec un petit lissage pour que le mouvement soit fluide.
export default function useParallax() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const root = document.documentElement;
        let target = 0, current = 0, ticking = false, frame = 0;

        function update() {
            current += (target - current) * 0.1;           // lissage (inertie)
            if (Math.abs(target - current) < 0.0005) current = target;
            root.style.setProperty('--p', current.toFixed(4));
            if (current !== target) frame = requestAnimationFrame(update);
            else ticking = false;
        }

        function readScroll() {
            const max = root.scrollHeight - window.innerHeight;
            target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            if (!ticking) { ticking = true; frame = requestAnimationFrame(update); }
        }

        window.addEventListener('scroll', readScroll, { passive: true });
        window.addEventListener('resize', readScroll);
        readScroll();

        return () => {
            window.removeEventListener('scroll', readScroll);
            window.removeEventListener('resize', readScroll);
            cancelAnimationFrame(frame);
        };
    }, []);
}
