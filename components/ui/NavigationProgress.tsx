'use client';

import { useEffect, useState, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

/**
 * Lightweight, non-blocking top navigation progress bar.
 * Starts immediately when an internal link is clicked and finishes
 * when the route/searchParams commit.
 */
export default function NavigationProgress() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [active, setActive] = useState(false);
    const [progress, setProgress] = useState(0);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const stop = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        if (safetyRef.current) {
            clearTimeout(safetyRef.current);
            safetyRef.current = null;
        }
        setProgress(100);
        setTimeout(() => {
            setActive(false);
            setProgress(0);
        }, 180);
    };

    const start = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        if (safetyRef.current) clearTimeout(safetyRef.current);

        setActive(true);
        setProgress(20);

        timerRef.current = setInterval(() => {
            setProgress((prev) => (prev < 88 ? prev + (90 - prev) * 0.15 : prev));
        }, 120);

        // Safety fallback so the bar never stays stuck on cancelled navigations
        safetyRef.current = setTimeout(() => {
            stop();
        }, 8000);
    };

    useEffect(() => {
        stop();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname, searchParams]);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                return;
            }
            const anchor = (e.target as HTMLElement | null)?.closest('a');
            if (!anchor) return;
            if (anchor.target && anchor.target !== '_self') return;
            if (anchor.hasAttribute('download')) return;

            const href = anchor.getAttribute('href');
            if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

            try {
                const url = new URL(href, window.location.origin);
                if (url.origin !== window.location.origin) return;
                if (url.pathname === window.location.pathname && url.search === window.location.search) return;
                start();
            } catch {
                // Ignore malformed URLs
            }
        };

        document.addEventListener('click', handleClick, true);
        return () => {
            document.removeEventListener('click', handleClick, true);
            if (timerRef.current) clearInterval(timerRef.current);
            if (safetyRef.current) clearTimeout(safetyRef.current);
        };
    }, []);

    if (!active && progress === 0) return null;

    return (
        <div
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none"
        >
            <div
                className="h-full bg-gradient-to-r from-primary via-amber-400 to-primary transition-all duration-200 ease-out shadow-[0_0_8px_rgba(255,104,0,0.6)]"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}
