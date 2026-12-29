import { createContext, useContext, useEffect, useState } from 'react';

const ExperienceContext = createContext({
  prefersReducedMotion: false,
  hasWebGL: true,
  isMobile: false,
  skipAnimation: false,
  setSkipAnimation: () => {},
  use3D: true,
});

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function ExperienceProvider({ children }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [skipAnimation, setSkipAnimation] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onMq = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);

    setHasWebGL(detectWebGL());

    return () => {
      mq.removeEventListener('change', onMq);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const use3D = hasWebGL && !prefersReducedMotion && !skipAnimation;

  return (
    <ExperienceContext.Provider
      value={{
        prefersReducedMotion,
        hasWebGL,
        isMobile,
        skipAnimation,
        setSkipAnimation,
        use3D,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  return useContext(ExperienceContext);
}
