import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader() {
    const preloaderRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!preloaderRef.current) return;

        const tl = gsap.timeline({
            defaults: { ease: 'power1.inOut' },
        });

        tl.to('.name-text span', {
            y: 0,
            stagger: 0.05,
            duration: 0.2,
        });

        tl.to('.preloader-item', {
            delay: 1,
            y: '100%',
            duration: 0.5,
            stagger: 0.1,
        })
            .to('.name-text span', { autoAlpha: 0 }, '<0.5')
            .to(preloaderRef.current, { autoAlpha: 0 }, '<1');
    }, []);

    return (
        <div className="fixed inset-0 z-[6] flex" ref={preloaderRef}>
            {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="preloader-item h-full w-[10%] bg-black" />
            ))}
            <p className="name-text flex text-[20vw] lg:text-[200px] font-anton text-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none overflow-hidden">
                {'LOREM'.split('').map((char, i) => (
                    <span key={i} className="inline-block translate-y-full">
                        {char}
                    </span>
                ))}
            </p>
        </div>
    );
}
