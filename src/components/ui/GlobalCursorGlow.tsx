import { useEffect, useRef } from 'react';

export function GlobalCursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only enable on devices that have a real fine pointer/mouse with hover support
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) {
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isVisible = false;
    let animationFrameId: number | null = null;

    const updateTransform = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 260}px, ${currentY - 260}px, 0)`;
      }
    };

    const animate = () => {
      animationFrameId = null;
      if (!isVisible) return;

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        currentX = targetX;
        currentY = targetY;
        updateTransform();
        return;
      }

      currentX += dx * 0.12;
      currentY += dy * 0.12;
      updateTransform();
      animationFrameId = requestAnimationFrame(animate);
    };

    const scheduleAnimate = () => {
      if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        // Snap immediately to mouse coordinates on first movement (no glide from center)
        currentX = targetX;
        currentY = targetY;
        updateTransform();
        if (glowRef.current) {
          glowRef.current.style.opacity = '1';
        }
        return;
      }

      scheduleAnimate();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      if (glowRef.current) {
        glowRef.current.style.opacity = '0';
      }
    };

    const handleMouseEnter = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      currentX = targetX;
      currentY = targetY;
      isVisible = true;
      updateTransform();
      if (glowRef.current) {
        glowRef.current.style.opacity = '1';
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 w-[520px] h-[520px] rounded-full z-10 mix-blend-screen opacity-0 transition-opacity duration-500 ease-out hidden md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(255, 255, 255, 0.065) 0%, rgba(255, 255, 255, 0.02) 35%, rgba(255, 255, 255, 0) 70%)',
        willChange: 'transform, opacity',
      }}
    />
  );
}
