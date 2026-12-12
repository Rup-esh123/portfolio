import React, { useEffect, useRef, useState, useCallback } from 'react';
import { RotateCcw } from 'lucide-react';

type GameStatus = 'idle' | 'playing' | 'gameover';

interface Obstacle {
  x: number;
  width: number;
  height: number;
  y: number;
  kind: 'cactus-sm' | 'cactus-lg' | 'cactus-double' | 'bird';
  wingFrame?: number;
}

interface GroundDot {
  x: number;
  yOffset: number;
  w: number;
}

interface Cloud {
  x: number;
  y: number;
  w: number;
}

const HIGH_SCORE_KEY = 'rupesh_dino_highscore';
const DINO_X = 48;
const STAND_W = 30;
const STAND_H = 34;
const DUCK_W = 40;
const DUCK_H = 20;

export const DinoGame: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const sizeRef = useRef({ w: 900, h: 190, groundY: 158 });
  const isInViewRef = useRef(false);
  const keysHeldRef = useRef({ jump: false, duck: false });
  const jumpBufferUntilRef = useRef(0);

  const [status, setStatus] = useState<GameStatus>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(HIGH_SCORE_KEY);
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const gameRef = useRef({
    status: 'idle' as GameStatus,
    dinoY: 158 - STAND_H,
    vy: 0,
    isJumping: false,
    isDucking: false,
    speed: 6.0,
    score: 0,
    highScore: highScore,
    distAccumulator: 0,
    nextSpawnDist: 320,
    legTimer: 0,
    legFrame: 0,
    obstacles: [] as Obstacle[],
    groundDots: Array.from({ length: 42 }, (_, i) => ({
      x: i * 36 + Math.random() * 18,
      yOffset: 5 + (i % 3) * 4,
      w: (i % 3) + 2,
    })) as GroundDot[],
    clouds: [
      { x: 180, y: 36, w: 42 },
      { x: 480, y: 26, w: 50 },
      { x: 820, y: 42, w: 36 },
      { x: 1120, y: 30, w: 44 },
    ] as Cloud[],
  });

  const syncHighScore = useCallback((newScore: number) => {
    if (newScore > gameRef.current.highScore) {
      gameRef.current.highScore = newScore;
      setHighScore(newScore);
      try {
        localStorage.setItem(HIGH_SCORE_KEY, String(newScore));
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  const resetAndStart = useCallback((withInitialJump = false) => {
    const g = gameRef.current;
    const { groundY } = sizeRef.current;
    g.status = 'playing';
    g.dinoY = groundY - STAND_H;
    g.vy = withInitialJump ? -11.0 : 0;
    g.isJumping = withInitialJump;
    g.isDucking = keysHeldRef.current.duck;
    g.speed = 6.0;
    g.score = 0;
    g.distAccumulator = 0;
    g.nextSpawnDist = 280;
    g.obstacles = [];
    jumpBufferUntilRef.current = 0;
    setScore(0);
    setStatus('playing');
    containerRef.current?.focus({ preventScroll: true });
  }, []);

  const triggerJump = useCallback(() => {
    const g = gameRef.current;
    if (g.status === 'idle') {
      resetAndStart(true);
      return;
    }
    if (g.status === 'playing') {
      if (!g.isJumping) {
        g.vy = -11.0;
        g.isJumping = true;
        g.isDucking = false;
        jumpBufferUntilRef.current = 0;
      } else {
        // Buffer jump input for 140ms so rapid presses before landing execute seamlessly
        jumpBufferUntilRef.current = performance.now() + 140;
      }
    }
  }, [resetAndStart]);

  // Track whether the game is visible in the viewport so SPACE works immediately on view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Keep canvas resolution synced 1:1 with responsive full-width viewport
  useEffect(() => {
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;
    if (!viewport || !canvas) return;

    const updateSize = () => {
      const rect = viewport.getBoundingClientRect();
      const w = Math.max(300, Math.round(rect.width));
      const h = Math.max(160, Math.round(rect.height));
      const groundY = h - 32;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      sizeRef.current = { w, h, groundY };

      if (!gameRef.current.isJumping) {
        gameRef.current.dinoY = groundY - STAND_H;
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(viewport);
    return () => ro.disconnect();
  }, []);

  const drawDino = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    groundY: number,
    ducking: boolean,
    legFrame: number,
    isGameOver: boolean
  ) => {
    ctx.fillStyle = '#F2F1EC';

    if (ducking && !gameRef.current.isJumping) {
      const dy = groundY - DUCK_H;
      ctx.fillRect(x, dy + 4, 28, 12);
      ctx.fillRect(x + 26, dy + 2, 14, 10);
      ctx.fillStyle = '#0B0C0E';
      ctx.fillRect(x + 33, dy + 4, 2.5, 2.5);
      ctx.fillStyle = '#F2F1EC';
      ctx.fillRect(x - 4, dy + 4, 5, 6);
      if (legFrame === 0) {
        ctx.fillRect(x + 8, dy + 16, 4, 4);
        ctx.fillRect(x + 18, dy + 16, 4, 2);
      } else {
        ctx.fillRect(x + 8, dy + 16, 4, 2);
        ctx.fillRect(x + 18, dy + 16, 4, 4);
      }
      return;
    }

    ctx.fillRect(x + 13, y, 16, 12);
    ctx.fillRect(x + 25, y + 6, 5, 4);
    ctx.fillStyle = isGameOver ? '#22D3B8' : '#0B0C0E';
    ctx.fillRect(x + 18, y + 3, 3, 3);

    ctx.fillStyle = '#F2F1EC';
    ctx.fillRect(x + 8, y + 11, 14, 14);
    ctx.fillRect(x + 4, y + 15, 8, 10);
    ctx.fillRect(x, y + 14, 5, 6);
    ctx.fillRect(x - 2, y + 12, 3, 4);
    ctx.fillRect(x + 22, y + 15, 4, 3);

    if (gameRef.current.isJumping || gameRef.current.status === 'idle') {
      ctx.fillRect(x + 8, y + 25, 4, 9);
      ctx.fillRect(x + 16, y + 25, 4, 9);
    } else if (legFrame === 0) {
      ctx.fillRect(x + 8, y + 25, 4, 9);
      ctx.fillRect(x + 16, y + 25, 4, 5);
    } else {
      ctx.fillRect(x + 8, y + 25, 4, 5);
      ctx.fillRect(x + 16, y + 25, 4, 9);
    }
  };

  const drawObstacle = (ctx: CanvasRenderingContext2D, obs: Obstacle) => {
    if (obs.kind === 'bird') {
      ctx.fillStyle = '#D4D4D8';
      ctx.fillRect(obs.x + 6, obs.y + 8, 18, 7);
      ctx.fillRect(obs.x, obs.y + 6, 8, 5);
      if ((obs.wingFrame || 0) === 0) {
        ctx.fillRect(obs.x + 10, obs.y, 6, 8);
      } else {
        ctx.fillRect(obs.x + 10, obs.y + 14, 6, 7);
      }
      return;
    }

    ctx.fillStyle = '#A1A1AA';
    if (obs.kind === 'cactus-sm') {
      ctx.fillRect(obs.x + 5, obs.y, 6, obs.height);
      ctx.fillRect(obs.x, obs.y + 7, 4, 8);
      ctx.fillRect(obs.x + 4, obs.y + 13, 3, 3);
      ctx.fillRect(obs.x + 12, obs.y + 5, 4, 9);
      ctx.fillRect(obs.x + 10, obs.y + 12, 3, 3);
    } else if (obs.kind === 'cactus-lg') {
      ctx.fillRect(obs.x + 6, obs.y, 8, obs.height);
      ctx.fillRect(obs.x, obs.y + 9, 5, 11);
      ctx.fillRect(obs.x + 4, obs.y + 17, 4, 3);
      ctx.fillRect(obs.x + 15, obs.y + 6, 5, 12);
      ctx.fillRect(obs.x + 13, obs.y + 15, 4, 3);
    } else {
      ctx.fillRect(obs.x + 4, obs.y + 4, 6, obs.height - 4);
      ctx.fillRect(obs.x, obs.y + 10, 4, 7);
      ctx.fillRect(obs.x + 18, obs.y, 7, obs.height);
      ctx.fillRect(obs.x + 13, obs.y + 8, 4, 9);
      ctx.fillRect(obs.x + 26, obs.y + 6, 4, 10);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId: number;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.6667, 2.5);
      lastTime = now;

      const g = gameRef.current;
      const { w, h, groundY } = sizeRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (g.status === 'playing') {
        g.speed = Math.min(12.0, 6.0 + g.score * 0.0045);

        // Sync ducking state continuously with held duck key
        g.isDucking = keysHeldRef.current.duck;

        if (g.isJumping) {
          const gravity = g.isDucking ? 1.35 : 0.62;
          g.dinoY += g.vy * dt;
          g.vy += gravity * dt;
          if (g.dinoY >= groundY - STAND_H) {
            g.dinoY = groundY - STAND_H;
            g.vy = 0;
            g.isJumping = false;

            // Continuous / buffered jump: if SPACE / UP is held or buffered, jump immediately on landing
            if (keysHeldRef.current.jump || now <= jumpBufferUntilRef.current) {
              g.vy = -11.0;
              g.isJumping = true;
              g.isDucking = false;
              jumpBufferUntilRef.current = 0;
            }
          }
        } else if (keysHeldRef.current.jump && !g.isDucking) {
          g.vy = -11.0;
          g.isJumping = true;
        }

        g.legTimer += dt;
        if (g.legTimer >= 6) {
          g.legTimer = 0;
          g.legFrame = g.legFrame === 0 ? 1 : 0;
        }

        g.distAccumulator += g.speed * dt;
        const newScore = Math.floor(g.distAccumulator / 8);
        if (newScore !== g.score) {
          g.score = newScore;
          setScore(newScore);
        }

        g.groundDots.forEach((dot) => {
          dot.x -= g.speed * dt;
          if (dot.x < -10) dot.x = w + Math.random() * 40;
        });
        g.clouds.forEach((cloud) => {
          cloud.x -= g.speed * 0.18 * dt;
          if (cloud.x < -60) cloud.x = w + 40;
        });

        g.nextSpawnDist -= g.speed * dt;
        if (g.nextSpawnDist <= 0) {
          const allowBird = g.score >= 180 && Math.random() < 0.28;
          if (allowBird) {
            const highFly = Math.random() < 0.55;
            g.obstacles.push({
              x: w + 20,
              width: 26,
              height: 20,
              y: highFly ? groundY - 44 : groundY - 26,
              kind: 'bird',
              wingFrame: 0,
            });
          } else {
            const roll = Math.random();
            if (roll < 0.4) {
              g.obstacles.push({
                x: w + 20,
                width: 16,
                height: 26,
                y: groundY - 26,
                kind: 'cactus-sm',
              });
            } else if (roll < 0.75) {
              g.obstacles.push({
                x: w + 20,
                width: 20,
                height: 36,
                y: groundY - 36,
                kind: 'cactus-lg',
              });
            } else {
              g.obstacles.push({
                x: w + 20,
                width: 30,
                height: 32,
                y: groundY - 32,
                kind: 'cactus-double',
              });
            }
          }
          g.nextSpawnDist = 230 + Math.random() * 200 + g.speed * 8;
        }

        const dinoBox = g.isDucking && !g.isJumping
          ? { x: DINO_X + 4, y: groundY - DUCK_H + 3, w: DUCK_W - 8, h: DUCK_H - 5 }
          : { x: DINO_X + 6, y: g.dinoY + 4, w: STAND_W - 10, h: STAND_H - 7 };

        for (let i = g.obstacles.length - 1; i >= 0; i--) {
          const obs = g.obstacles[i];
          obs.x -= (obs.kind === 'bird' ? g.speed * 1.12 : g.speed) * dt;
          obs.wingFrame = obs.kind === 'bird' && Math.floor(now / 160) % 2 === 0 ? 1 : 0;

          const obsBox = {
            x: obs.x + 3,
            y: obs.y + 3,
            w: obs.width - 6,
            h: obs.height - 6,
          };

          const collided =
            dinoBox.x < obsBox.x + obsBox.w &&
            dinoBox.x + dinoBox.w > obsBox.x &&
            dinoBox.y < obsBox.y + obsBox.h &&
            dinoBox.y + dinoBox.h > obsBox.y;

          if (collided) {
            g.status = 'gameover';
            setStatus('gameover');
            syncHighScore(g.score);
            break;
          }

          if (obs.x + obs.width < -20) {
            g.obstacles.splice(i, 1);
          }
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      g.clouds.forEach((c) => {
        if (c.x < w + 60) {
          ctx.fillRect(c.x, c.y, c.w, 6);
          ctx.fillRect(c.x + 8, c.y - 4, c.w - 16, 5);
        }
      });

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w, groundY);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      g.groundDots.forEach((dot) => {
        if (dot.x < w + 20) {
          ctx.fillRect(dot.x, groundY + dot.yOffset, dot.w, 1.5);
        }
      });

      g.obstacles.forEach((obs) => drawObstacle(ctx, obs));

      drawDino(
        ctx,
        DINO_X,
        g.dinoY,
        groundY,
        g.isDucking,
        g.legFrame,
        g.status === 'gameover'
      );

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [syncHighScore]);

  // Continuous & simultaneous keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      const g = gameRef.current;
      const isFocused = containerRef.current?.contains(document.activeElement);
      const isPlaying = g.status === 'playing';
      const isActiveZone = isPlaying || isFocused || isInViewRef.current;

      if (!isActiveZone) return;

      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        keysHeldRef.current.jump = true;
        if (g.status === 'gameover') {
          if (!e.repeat) resetAndStart(true);
        } else {
          triggerJump();
        }
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        keysHeldRef.current.duck = true;
        g.isDucking = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        keysHeldRef.current.jump = false;
      } else if (e.code === 'ArrowDown') {
        keysHeldRef.current.duck = false;
        gameRef.current.isDucking = false;
      }
    };

    const handleWindowBlur = () => {
      keysHeldRef.current.jump = false;
      keysHeldRef.current.duck = false;
      gameRef.current.isDucking = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleWindowBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [resetAndStart, triggerJump]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only respond to primary button / touch
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    containerRef.current?.focus({ preventScroll: true });
    if (gameRef.current.status === 'gameover') {
      resetAndStart(true);
    } else {
      triggerJump();
    }
  };

  return (
    <div className="w-full mt-20 sm:mt-28 text-center">
      {/* Eye-Catchy Section Heading Above Game */}
      <div className="mb-6 px-4">
        <h3 className="font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight text-white">
          Taking a break?
        </h3>
        <p className="text-sm sm:text-base text-neutral-300 mt-1.5 font-medium tracking-tight">
          One last challenge before you go.
        </p>
      </div>

      {/* Frameless Full-Width Game Area */}
      <div
        ref={containerRef}
        tabIndex={0}
        role="application"
        aria-label="Chrome Dinosaur Endless Runner Game"
        className="relative w-full text-left focus:outline-none select-none"
      >
        {/* Top Score HUD */}
        <div className="flex items-center justify-between text-xs font-mono mb-2 px-1">
          <span className="text-neutral-500 uppercase tracking-widest flex items-center gap-2">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                status === 'playing' ? 'bg-[#22D3B8] animate-pulse' : 'bg-neutral-500'
              }`}
            />
            <span>Dino Run</span>
          </span>

          <div className="flex items-center gap-4 text-neutral-400">
            <span>HI {String(highScore).padStart(5, '0')}</span>
            <span className="text-white font-semibold">
              {String(score).padStart(5, '0')}
            </span>
          </div>
        </div>

        {/* Full-Width Frameless Canvas Viewport */}
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          style={{ touchAction: 'manipulation' }}
          className="relative w-full h-[175px] sm:h-[195px] md:h-[210px] cursor-pointer overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
          />

          {/* Initial State Overlay */}
          {status === 'idle' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <p className="font-mono text-xs sm:text-sm font-semibold text-white tracking-wider">
                Press SPACE to Start
              </p>
              <p className="text-[11px] text-neutral-400 mt-1">
                Jump over obstacles. Don&apos;t get caught!
              </p>
            </div>
          )}

          {/* Game Over Overlay */}
          {status === 'gameover' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 backdrop-blur-[2px] px-4 text-center">
              <p className="font-mono text-sm sm:text-base font-bold tracking-[0.2em] text-white">
                GAME OVER
              </p>
              <div className="flex items-center gap-4 text-[11px] font-mono text-neutral-300 mt-1.5 mb-3">
                <span>SCORE: {score}</span>
                <span className="text-[#22D3B8]">BEST: {highScore}</span>
              </div>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  e.currentTarget.blur();
                  resetAndStart(false);
                }}
                className="glass-btn inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-semibold text-white hover:text-[#22D3B8] transition-all hover:scale-105 active:scale-95"
              >
                <RotateCcw size={12} />
                <span>RESTART</span>
              </button>
            </div>
          )}
        </div>

        {/* Subtle Controls Hint */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-neutral-500 px-1">
          <span>SPACE / ↑ / TAP — Jump</span>
          <span>↓ — Duck</span>
        </div>
      </div>

      {/* Subtle Footer Below Game */}
      <p className="text-[11px] font-mono text-neutral-500 mt-3.5">
        Built for fun. Powered by curiosity.
      </p>
    </div>
  );
};
