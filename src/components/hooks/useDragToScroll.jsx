import { useRef, useEffect } from 'react';

export const useDragToScroll = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let isDown = false;
    let startX;
    let scrollLeft;
    let hasMoved = false;

    const onMouseDown = (e) => {
      // Allow dragging to start anywhere in the container
      isDown = true;
      hasMoved = false;
      el.classList.add('active-drag');
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
      
      // Prevent default to avoid text selection during drag
      e.preventDefault();
    };

    const onMouseLeave = () => {
      isDown = false;
      el.classList.remove('active-drag');
    };

    const onMouseUp = (e) => {
      isDown = false;
      el.classList.remove('active-drag');
      
      // If we haven't moved much, it's probably a click, so don't prevent it
      if (!hasMoved && e.target.closest('button')) {
        // Let the button click happen normally
        return;
      }
      
      // If we did drag, prevent any button clicks
      if (hasMoved && e.target.closest('button')) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const onMouseMove = (e) => {
      if (!isDown) return;
      
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 2;
      
      // If movement is significant, mark as moved
      if (Math.abs(walk) > 5) {
        hasMoved = true;
        e.preventDefault();
        el.scrollLeft = scrollLeft - walk;
      }
    };

    // Prevent click events on buttons when we've dragged
    const onClickCapture = (e) => {
      if (hasMoved && e.target.closest('button')) {
        e.preventDefault();
        e.stopPropagation();
        hasMoved = false; // Reset for next interaction
      }
    };

    el.addEventListener('mousedown', onMouseDown);
    el.addEventListener('mouseleave', onMouseLeave);
    el.addEventListener('mouseup', onMouseUp);
    el.addEventListener('mousemove', onMouseMove);
    el.addEventListener('click', onClickCapture, true); // Use capture phase

    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      el.removeEventListener('mouseleave', onMouseLeave);
      el.removeEventListener('mouseup', onMouseUp);
      el.removeEventListener('mousemove', onMouseMove);
      el.removeEventListener('click', onClickCapture, true);
    };
  }, []);

  return scrollRef;
};