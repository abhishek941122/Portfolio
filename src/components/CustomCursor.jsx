import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR = 'a, button, input, textarea, select, [role="button"]';

const CustomCursor = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const [isPressed, setIsPressed] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const ringX = useSpring(cursorX, { stiffness: 500, damping: 32, mass: 0.4 });
    const ringY = useSpring(cursorY, { stiffness: 500, damping: 32, mass: 0.4 });

    useEffect(() => {
        const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
        if (!mediaQuery.matches) return;

        let initialized = false;
        const handleMouseMove = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            if (!initialized) {
                ringX.jump(e.clientX);
                ringY.jump(e.clientY);
                initialized = true;
            }
            setIsVisible(true);
            setIsHovering(Boolean(e.target?.closest?.(INTERACTIVE_SELECTOR)));
        };

        const handleMouseDown = () => setIsPressed(true);
        const handleMouseUp = () => setIsPressed(false);
        const handleMouseLeave = () => setIsVisible(false);

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);
        document.documentElement.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
            document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [cursorX, cursorY, ringX, ringY]);

    if (!isVisible) return null;

    const ringSize = isHovering ? 44 : 30;

    return (
        <>
            {/* Smooth Outer Ring */}
            <motion.div
                className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] hidden md:block border-3 border-black"
                style={{
                    x: ringX,
                    y: ringY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    width: ringSize,
                    height: ringSize,
                    scale: isPressed ? 0.85 : 1,
                    backgroundColor: isHovering ? 'rgba(255, 107, 107, 0.35)' : 'rgba(255, 255, 255, 0)',
                }}
                transition={{ duration: 0.15 }}
            />

            {/* Zero-lag Center Dot */}
            <motion.div
                className="fixed top-0 left-0 h-2 w-2 rounded-full bg-black pointer-events-none z-[9999] hidden md:block"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                animate={{
                    scale: isPressed ? 1.5 : 1,
                }}
                transition={{ duration: 0.1 }}
            />
        </>
    );
};

export default CustomCursor;
