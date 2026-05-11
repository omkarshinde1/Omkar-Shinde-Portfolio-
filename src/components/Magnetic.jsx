import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';

export default function Magnetic({ children }) {
    const magnetic = useRef(null);

    useEffect(() => {
        // High-end elastic easing for that premium feel
        const xTo = gsap.quickTo(magnetic.current, "x", { duration: 1, ease: "elastic.out(1, 0.3)" })
        const yTo = gsap.quickTo(magnetic.current, "y", { duration: 1, ease: "elastic.out(1, 0.3)" })

        const mouseMove = (e) => {
            const { clientX, clientY } = e;
            const { height, width, left, top } = magnetic.current.getBoundingClientRect();
            
            // Calculating the center point of the element
            const x = clientX - (left + width / 2)
            const y = clientY - (top + height / 2)
            
            // 0.35 is the strength. Adjust this for more or less "pull"
            xTo(x * 0.35);
            yTo(y * 0.35);
        }

        const mouseLeave = () => {
            xTo(0);
            yTo(0);
        }

        const currentElement = magnetic.current;
        
        if (currentElement) {
            currentElement.addEventListener("mousemove", mouseMove);
            currentElement.addEventListener("mouseleave", mouseLeave);
        }

        // Cleanup: Memory leak prevent karnyasaathi ani smoothness maintain karnyasaathi
        return () => {
            if (currentElement) {
                currentElement.removeEventListener("mousemove", mouseMove);
                currentElement.removeEventListener("mouseleave", mouseLeave);
            }
        }
    }, [])

    // children la ref pass karne garjeche ahe jyamule gsap la element sapdel
    return React.cloneElement(children, { ref: magnetic })
}