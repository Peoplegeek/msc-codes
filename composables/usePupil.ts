export const usePupil = () => {
  const route = useRoute();
  
  let isScrolling = false;
  let scrollEndTimer: NodeJS.Timeout | null = null;
  let lastScrollY = 0;
  let scrollStartY = 0;
  let scrollStartTime = 0;

  const getScrollData = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercentage = scrollableHeight > 0 
      ? Math.round((window.scrollY / scrollableHeight) * 100) 
      : 0;

    return {
      scroll_x: window.scrollX,
      scroll_y: window.scrollY,
      viewport_width: window.innerWidth,
      viewport_height: window.innerHeight,
      document_width: document.documentElement.scrollWidth,
      document_height: document.documentElement.scrollHeight,
      scroll_percentage: scrollPercentage,
      path: route.path,
      timestamp_ms: Date.now()
    };
  };

  const sendPupilEvent = async (label: string, data: Record<string, unknown>) => {
    try {
      await $fetch('/api/pupil/event', {
        method: 'POST',
        body: { label, data }
      });
    } catch (e) {
      console.error('Failed to send pupil annotation:', e);
    }
  };

  const handleScrollStart = async () => {
    scrollStartY = window.scrollY;
    scrollStartTime = Date.now();
    lastScrollY = window.scrollY;

    const data = getScrollData();
    await sendPupilEvent('scroll_start', {
      ...data,
      scroll_start_y: scrollStartY
    });
  };

  const handleScrollProgress = async () => {
    const currentY = window.scrollY;
    const direction = currentY > lastScrollY ? 'down' : currentY < lastScrollY ? 'up' : 'none';
    const deltaY = currentY - lastScrollY;
    const totalDeltaY = currentY - scrollStartY;

    const data = getScrollData();
    await sendPupilEvent('scroll_progress', {
      ...data,
      direction,
      delta_y: deltaY,
      total_delta_y: totalDeltaY,
      scroll_start_y: scrollStartY,
      duration_ms: Date.now() - scrollStartTime
    });

    lastScrollY = currentY;
  };

  const handleScrollEnd = async () => {
    const currentY = window.scrollY;
    const totalDeltaY = currentY - scrollStartY;
    const scrollDuration = Date.now() - scrollStartTime;
    const avgScrollSpeed = scrollDuration > 0 ? totalDeltaY / scrollDuration : 0;

    const data = getScrollData();
    await sendPupilEvent('scroll_end', {
      ...data,
      scroll_start_y: scrollStartY,
      scroll_end_y: currentY,
      total_delta_y: totalDeltaY,
      duration_ms: scrollDuration,
      avg_speed_px_per_ms: avgScrollSpeed
    });

    isScrolling = false;
  };

  const handleScroll = () => {
    if (!isScrolling) {
      isScrolling = true;
      handleScrollStart();
    } else {
      handleScrollProgress();
    }

    if (scrollEndTimer) {
      clearTimeout(scrollEndTimer);
    }

    scrollEndTimer = setTimeout(() => {
      handleScrollEnd();
    }, 150);
  };

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
    if (scrollEndTimer) {
      clearTimeout(scrollEndTimer);
    }
  });

  return {
    sendAnnotation: async (label: string, data: Record<string, unknown>) => {
      await sendPupilEvent(label, data);
    }
  };
};

