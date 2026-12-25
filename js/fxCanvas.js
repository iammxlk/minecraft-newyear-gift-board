// Dual-layer Canvas 2D renderer:
// 1) bgCanvas: Minecraft winter midnight sky (pixel moon, twinkling star crosses, drifting voxel clouds, snowy spruce forest with glowing village lanterns, falling pixel snow)
// 2) fxCanvas: Block-breaking pixel debris, rarity sparkle bursts, fullscreen pixel Fireworks

const BLOCK_PALETTE = ['#F7C948', '#FFE985', '#D99316', '#8A510B', '#543006'];

const TIER_SPARKS = {
  legendary: ['#A855F7', '#E879F9', '#FACC15', '#FEF08A', '#38BDF8', '#FFFFFF'],
  epic: ['#2DE2E6', '#82F8FA', '#38BDF8', '#FACC15', '#FFFFFF'],
  rare: ['#2CE870', '#86FFAD', '#FACC15', '#FEF08A', '#FFFFFF'],
  common: ['#F7C948', '#C98948', '#FF6B81', '#FDE047', '#FFFFFF'],
};

const FIREWORK_PALETTES = [
  ['#FACC15', '#FEF08A', '#A855F7', '#E879F9', '#FFFFFF'],
  ['#2DE2E6', '#82F8FA', '#38BDF8', '#FDE047', '#FFFFFF'],
  ['#2CE870', '#86FFAD', '#FACC15', '#FFFFFF'],
  ['#FF5E7E', '#FACC15', '#C084FC', '#FFFFFF'],
];

export class MinecraftFX {
  constructor(bgCanvas, fxCanvas) {
    this.bgCanvas = bgCanvas;
    this.fxCanvas = fxCanvas;
    this.bgCtx = bgCanvas.getContext('2d');
    this.fxCtx = fxCanvas.getContext('2d');

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.motionQuery.addEventListener?.('change', (e) => {
      this.reducedMotion = e.matches;
      this.drawBackgroundStatic();
    });

    this.stars = [];
    this.clouds = [];
    this.snowflakes = [];
    this.particles = [];
    this.rockets = [];
    this.moonLayout = null;
    this.fireworksUntil = 0;
    this.nextRocketAt = 0;

    this.rafId = null;
    this.lastFrame = 0;
    this.paused = false;

    this.handleResize = this.resize.bind(this);
    this.handleVisibility = this.onVisibilityChange.bind(this);
    this.loop = this.tick.bind(this);
  }

  start() {
    this.resize();
    window.addEventListener('resize', this.handleResize);
    document.addEventListener('visibilitychange', this.handleVisibility);

    // Recompute cached moon clearance once DOM layout settles after fonts/render
    requestAnimationFrame(() => {
      this.computeMoonLayout();
      this.drawBackgroundStatic();
    });

    this.lastFrame = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    document.removeEventListener('visibilitychange', this.handleVisibility);
  }

  onVisibilityChange() {
    this.paused = document.hidden;
    if (!this.paused) {
      this.lastFrame = performance.now();
    }
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    for (const canvas of [this.bgCanvas, this.fxCanvas]) {
      canvas.width = Math.floor(this.width * this.dpr);
      canvas.height = Math.floor(this.height * this.dpr);
      canvas.style.width = `${this.width}px`;
      canvas.style.height = `${this.height}px`;
    }

    this.bgCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.fxCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.bgCtx.imageSmoothingEnabled = false;
    this.fxCtx.imageSmoothingEnabled = false;

    this.seedEnvironment();
    this.computeMoonLayout();
    this.drawBackgroundStatic();
  }

  computeMoonLayout() {
    if (this.width < 1140) {
      this.moonLayout = null;
      return;
    }

    const hudEl = document.querySelector('.hud');
    const gridEl = document.getElementById('gift-grid');
    const hudBottom = hudEl ? Math.ceil(hudEl.getBoundingClientRect().bottom) : 76;
    const gridRect = gridEl ? gridEl.getBoundingClientRect() : null;

    const unit = Math.max(4, Math.min(8, Math.round(this.width / 250)));
    const size = unit * 8;
    const haloPad = unit * 2;
    const totalSpan = size + haloPad * 2;

    let finalX = Math.round(
      Math.max(
        16,
        gridRect
          ? Math.min(gridRect.left - size - haloPad - 8, this.width * 0.03)
          : this.width * 0.03
      )
    );
    let finalY = Math.round(hudBottom + haloPad + 6);

    if (gridRect) {
      const overlapsBox =
        finalX + size + haloPad > gridRect.left - 4 &&
        finalY + size + haloPad > gridRect.top - 4;
      if (overlapsBox) {
        const topSkyRoom = gridRect.top - hudBottom;
        if (topSkyRoom >= totalSpan + 4) {
          finalX = Math.round(gridRect.left);
          finalY = Math.round(hudBottom + (topSkyRoom - size) / 2);
        } else if (gridRect.left >= totalSpan + 12) {
          finalX = Math.round((gridRect.left - size) / 2);
          finalY = Math.round(hudBottom + haloPad + 4);
        } else {
          this.moonLayout = null;
          return;
        }
      }
    }

    this.moonLayout = { x: finalX, y: finalY, unit, size, haloPad };
  }

  seedEnvironment() {
    // Crisp starfield across upper sky (with occasional 4-point pixel sparkle stars)
    const starCount = Math.max(52, Math.floor((this.width * this.height) / 22000));
    this.stars = Array.from({ length: starCount }, (_, i) => {
      const size = i % 9 === 0 ? 4 : i % 3 === 0 ? 3 : 2;
      return {
        x: Math.floor(Math.random() * this.width),
        y: Math.floor(Math.random() * this.height * 0.66),
        size,
        cross: i % 11 === 0,
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 1.7,
        tint: i % 8 === 0 ? '#FDE68A' : i % 5 === 0 ? '#BAE6FD' : '#E2E8F0',
      };
    });

    // Layered Minecraft pixel clouds drifting gently across the upper night sky
    const cloudCount = Math.max(3, Math.min(6, Math.floor(this.width / 320)));
    this.clouds = Array.from({ length: cloudCount }, (_, i) => {
      const blockW = 84 + Math.floor(Math.random() * 76);
      return {
        x: ((this.width + 240) / cloudCount) * i - 80,
        y: Math.round(this.height * (0.11 + (i % 3) * 0.085)),
        w: Math.round(blockW / 8) * 8,
        h: 16 + (i % 2) * 8,
        speed: 5 + (i % 3) * 3.5,
      };
    });

    // Gentle square pixel snowflakes
    const snowCount = this.reducedMotion
      ? 24
      : Math.max(50, Math.floor((this.width * this.height) / 24000));
    this.snowflakes = Array.from({ length: snowCount }, () => {
      const depth = Math.random();
      const size = depth > 0.72 ? 5 : depth > 0.35 ? 4 : 3;
      return {
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size,
        vy: 16 + depth * 30,
        vx: -9 + Math.random() * 18,
        driftPhase: Math.random() * Math.PI * 2,
        alpha: 0.24 + depth * 0.44,
      };
    });
  }

  drawVoxelClouds(ctx) {
    for (const c of this.clouds) {
      const cx = Math.round(c.x);
      const cy = c.y;
      // Stepped classic blocky Minecraft cloud silhouette
      ctx.fillStyle = 'rgba(148, 179, 232, 0.075)';
      ctx.fillRect(cx, cy, c.w, c.h);
      ctx.fillRect(cx + 16, cy - 8, Math.max(32, c.w - 32), 8);
      // Faint moonlit upper pixel highlight
      ctx.fillStyle = 'rgba(219, 234, 254, 0.085)';
      ctx.fillRect(cx + 16, cy - 8, Math.max(32, c.w - 32), 3);
    }
  }

  drawPixelMoon(ctx) {
    if (!this.moonLayout) return;
    const { x: finalX, y: finalY, unit, size, haloPad } = this.moonLayout;

    // Soft stepped lunar pixel halo
    ctx.fillStyle = 'rgba(224, 242, 254, 0.07)';
    ctx.fillRect(finalX - haloPad, finalY - haloPad, size + haloPad * 2, size + haloPad * 2);
    ctx.fillStyle = 'rgba(224, 242, 254, 0.14)';
    ctx.fillRect(finalX - unit, finalY - unit, size + unit * 2, size + unit * 2);

    // Base square Minecraft moon face
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(finalX, finalY, size, size);

    // Pixel crater texture
    ctx.fillStyle = '#DCE6F4';
    ctx.fillRect(finalX + unit, finalY + unit, unit * 2, unit * 2);
    ctx.fillRect(finalX + unit * 5, finalY + unit * 2, unit * 2, unit);
    ctx.fillRect(finalX + unit * 4, finalY + unit * 5, unit * 3, unit * 2);
    ctx.fillRect(finalX + unit * 2, finalY + unit * 6, unit, unit);

    ctx.fillStyle = '#B9CBE3';
    ctx.fillRect(finalX + unit, finalY + unit * 2, unit, unit);
    ctx.fillRect(finalX + unit * 5, finalY + unit * 6, unit * 2, unit);
    ctx.fillRect(finalX + unit * 6, finalY + unit, unit, unit);
  }

  drawVoxelHorizon(ctx, timeSec) {
    const baseY = this.height - 24;
    const step = 28;

    // Far dark-indigo voxel mountain range
    ctx.fillStyle = '#0B1733';
    for (let x = 0; x < this.width + step; x += step) {
      const ridge = Math.round((Math.sin(x * 0.005 + 1.2) + Math.cos(x * 0.013)) * 22 + 54);
      const h = Math.max(24, Math.round(ridge / 8) * 8);
      ctx.fillRect(x, baseY - h, step + 1, h + 10);
    }

    // Closer midnight snow-hill ridge
    ctx.fillStyle = '#112247';
    for (let x = 0; x < this.width + step; x += step) {
      const wave = Math.round((Math.sin(x * 0.009) + Math.cos(x * 0.022)) * 16 + 32);
      const h = Math.max(16, Math.round(wave / 8) * 8);
      ctx.fillRect(x, baseY - h, step + 1, h + 10);
    }

    // Snowy voxel spruce trees framing left and right flanks
    const treePositions = [
      { x: this.width * 0.028, s: 8 },
      { x: this.width * 0.072, s: 6 },
      { x: this.width * 0.155, s: 5 },
      { x: this.width * 0.845, s: 5 },
      { x: this.width * 0.925, s: 6 },
      { x: this.width * 0.968, s: 8 },
    ];

    for (const tree of treePositions) {
      const tx = Math.round(tree.x);
      const u = tree.s;
      // Trunk
      ctx.fillStyle = '#231710';
      ctx.fillRect(tx - Math.floor(u / 2), baseY - u * 2, u, u * 2);
      // Layered dark pine foliage
      ctx.fillStyle = '#0D3033';
      ctx.fillRect(tx - u * 2.5, baseY - u * 4, u * 5, u * 2);
      ctx.fillRect(tx - u * 2, baseY - u * 6, u * 4, u * 2);
      ctx.fillRect(tx - u * 1.2, baseY - u * 8, u * 2.4, u * 2);
      ctx.fillRect(tx - u * 0.5, baseY - u * 9, u, u);
      // Moonlit snow caps on spruce boughs
      ctx.fillStyle = 'rgba(226, 240, 255, 0.62)';
      ctx.fillRect(tx - u * 0.5, baseY - u * 9, u, Math.max(2, Math.floor(u * 0.45)));
      ctx.fillRect(tx - u * 1.2, baseY - u * 8, u * 2.4, Math.max(2, Math.floor(u * 0.35)));
      ctx.fillRect(tx - u * 2, baseY - u * 6, u * 4, Math.max(2, Math.floor(u * 0.35)));
    }

    // Cozy warm Minecraft pixel lanterns nestled near the snowy horizon flanks
    if (this.width >= 900) {
      const lanterns = [
        { x: Math.round(this.width * 0.052), y: baseY - 12, phase: 0.4 },
        { x: Math.round(this.width * 0.946), y: baseY - 12, phase: 2.1 },
      ];
      for (const l of lanterns) {
        const flicker = this.reducedMotion
          ? 0.9
          : 0.82 + 0.18 * Math.sin(timeSec * 3.4 + l.phase);
        // Warm stepped pixel light halo
        ctx.fillStyle = `rgba(251, 191, 36, ${0.1 * flicker})`;
        ctx.fillRect(l.x - 16, l.y - 16, 36, 32);
        ctx.fillStyle = `rgba(253, 224, 71, ${0.18 * flicker})`;
        ctx.fillRect(l.x - 8, l.y - 8, 20, 20);
        // Lantern iron cap & glowing core
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(l.x - 1, l.y - 4, 8, 3);
        ctx.fillRect(l.x - 1, l.y + 7, 8, 3);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(l.x, l.y - 1, 6, 8);
        ctx.fillStyle = '#FEF08A';
        ctx.fillRect(l.x + 1, l.y + 1, 4, 4);
      }
    }
  }

  drawBackgroundStatic(timeSec = 0) {
    const ctx = this.bgCtx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Rich winter midnight sky with subtle teal-indigo festive horizon lift
    const grad = ctx.createLinearGradient(0, 0, 0, this.height);
    grad.addColorStop(0, '#060C1D');
    grad.addColorStop(0.5, '#0E1C3D');
    grad.addColorStop(0.84, '#162C57');
    grad.addColorStop(1, '#1D396A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);

    // Pixel stars + 4-point sparkle stars
    for (const s of this.stars) {
      const twinkle = this.reducedMotion
        ? 0.72
        : 0.36 + 0.64 * (0.5 + 0.5 * Math.sin(timeSec * s.speed + s.phase));
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = s.tint;
      ctx.fillRect(s.x, s.y, s.size, s.size);
      if (s.cross && twinkle > 0.68) {
        ctx.globalAlpha = twinkle * 0.45;
        ctx.fillRect(s.x - s.size, s.y + 1, s.size * 3, Math.max(1, s.size - 2));
        ctx.fillRect(s.x + 1, s.y - s.size, Math.max(1, s.size - 2), s.size * 3);
      }
    }
    ctx.globalAlpha = 1;

    this.drawVoxelClouds(ctx);
    this.drawPixelMoon(ctx);
    this.drawVoxelHorizon(ctx, timeSec);

    // Falling square pixel snow
    ctx.fillStyle = '#EEF7FF';
    for (const f of this.snowflakes) {
      ctx.globalAlpha = f.alpha;
      ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size);
    }
    ctx.globalAlpha = 1;
  }

  // Spawn block-breaking pixel debris from a clicked box's screen rect
  spawnBlockBreak(rect, tier = 'common') {
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const count = this.reducedMotion ? 10 : 38;

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 95 + Math.random() * 270;
      const isSpark = i % 3 === 0;
      const palette = isSpark ? TIER_SPARKS[tier] || BLOCK_PALETTE : BLOCK_PALETTE;
      this.particles.push({
        x: rect.left + Math.random() * rect.width,
        y: rect.top + Math.random() * rect.height,
        vx: Math.cos(angle) * speed * 0.85 + (Math.random() - 0.5) * 60,
        vy: Math.sin(angle) * speed * 0.7 - 115 - Math.random() * 90,
        size: isSpark ? 5 + Math.floor(Math.random() * 4) : 6 + Math.floor(Math.random() * 6),
        color: palette[Math.floor(Math.random() * palette.length)],
        gravity: 690,
        drag: 0.985,
        life: 0.46 + Math.random() * 0.42,
        maxLife: 0.88,
        glow: isSpark,
      });
    }

    const burstCount = this.reducedMotion ? 6 : 18;
    const sparks = TIER_SPARKS[tier] || TIER_SPARKS.common;
    for (let i = 0; i < burstCount; i += 1) {
      const angle = (Math.PI * 2 * i) / burstCount;
      const speed = 135 + Math.random() * 145;
      this.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        size: 6,
        color: sparks[i % sparks.length],
        gravity: 340,
        drag: 0.96,
        life: 0.52 + Math.random() * 0.25,
        maxLife: 0.77,
        glow: true,
      });
    }
  }

  // Celebration radial sparkle burst framing the modal perimeter
  spawnTierBurst(tier) {
    const sparks = TIER_SPARKS[tier] || TIER_SPARKS.common;
    const count = this.reducedMotion
      ? 12
      : tier === 'legendary'
        ? 68
        : tier === 'epic'
          ? 44
          : tier === 'rare'
            ? 36
            : 20;

    for (let i = 0; i < count; i += 1) {
      const side = i % 2 === 0 ? 0.16 : 0.84;
      const originX =
        tier === 'common'
          ? this.width * (0.25 + Math.random() * 0.5)
          : this.width * (side + (Math.random() - 0.5) * 0.18);
      const originY = this.height * (0.28 + Math.random() * 0.36);
      const angle = Math.random() * Math.PI * 2;
      const speed = 120 + Math.random() * (tier === 'legendary' ? 320 : 220);

      this.particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 70,
        size: 5 + Math.floor(Math.random() * 5),
        color: sparks[Math.floor(Math.random() * sparks.length)],
        gravity: 250,
        drag: 0.965,
        life: 0.78 + Math.random() * 0.55,
        maxLife: 1.33,
        glow: true,
      });
    }
  }

  // Fullscreen Minecraft pixel fireworks show for Legendary drop
  launchFireworks(durationMs = 6000) {
    const now = performance.now();
    this.fireworksUntil = now + (this.reducedMotion ? 1600 : durationMs);
    this.nextRocketAt = now;

    // Opening salvo biased to the visible sky flanks framing the reveal modal
    this.spawnRocket(this.width * 0.11);
    this.spawnRocket(this.width * 0.89);
    if (!this.reducedMotion) {
      this.spawnRocket(this.width * 0.2);
      this.spawnRocket(this.width * 0.8);
    }
  }

  stopFireworks() {
    this.fireworksUntil = 0;
  }

  spawnRocket(xPos) {
    const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
    const flankLeft = Math.random() < 0.5;
    const defaultX = flankLeft
      ? this.width * (0.06 + Math.random() * 0.18)
      : this.width * (0.76 + Math.random() * 0.18);
    const targetY = this.height * (0.12 + Math.random() * 0.34);
    this.rockets.push({
      x: xPos ?? defaultX,
      y: this.height - 24,
      vx: (Math.random() - 0.5) * 55,
      vy: -(550 + Math.random() * 210),
      targetY,
      palette,
      trailTimer: 0,
    });
  }

  detonateRocket(rocket) {
    const count = this.reducedMotion ? 18 : 52;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
      const ring = i % 2 === 0 ? 1 : 0.58;
      const speed = (135 + Math.random() * 215) * ring;
      this.particles.push({
        x: rocket.x,
        y: rocket.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: ring === 1 ? 6 : 4,
        color: rocket.palette[i % rocket.palette.length],
        gravity: 205,
        drag: 0.955,
        life: 0.85 + Math.random() * 0.55,
        maxLife: 1.4,
        glow: true,
      });
    }
  }

  tick(now) {
    this.rafId = requestAnimationFrame(this.loop);
    if (this.paused) return;

    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrame) / 1000));
    this.lastFrame = now;

    if (!this.reducedMotion) {
      const timeSec = now * 0.001;
      for (const c of this.clouds) {
        c.x += c.speed * dt;
        if (c.x > this.width + 60) {
          c.x = -c.w - 40;
        }
      }
      for (const f of this.snowflakes) {
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(timeSec * 0.9 + f.driftPhase) * 14) * dt;
        if (f.y > this.height - 20) {
          f.y = -f.size;
          f.x = Math.random() * this.width;
        }
        if (f.x < -8) f.x = this.width + 4;
        if (f.x > this.width + 8) f.x = -4;
      }
      this.drawBackgroundStatic(timeSec);
    }

    if (this.fireworksUntil > now && now >= this.nextRocketAt) {
      this.spawnRocket();
      this.nextRocketAt = now + (this.reducedMotion ? 750 : 320 + Math.random() * 240);
    }

    const ctx = this.fxCtx;
    if (this.rockets.length === 0 && this.particles.length === 0) {
      ctx.clearRect(0, 0, this.width, this.height);
      return;
    }

    ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.rockets.length - 1; i >= 0; i -= 1) {
      const r = this.rockets[i];
      r.x += r.vx * dt;
      r.y += r.vy * dt;
      r.vy += 120 * dt;
      r.trailTimer += dt;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(Math.round(r.x - 3), Math.round(r.y - 3), 6, 6);
      ctx.fillStyle = r.palette[0];
      ctx.fillRect(Math.round(r.x - 2), Math.round(r.y + 3), 4, 5);

      if (r.trailTimer > 0.025) {
        r.trailTimer = 0;
        this.particles.push({
          x: r.x,
          y: r.y + 4,
          vx: (Math.random() - 0.5) * 28,
          vy: 30 + Math.random() * 40,
          size: 4,
          color: '#FEF08A',
          gravity: 80,
          drag: 0.94,
          life: 0.22,
          maxLife: 0.22,
          glow: false,
        });
      }

      if (r.y <= r.targetY || r.vy >= -40) {
        this.detonateRocket(r);
        this.rockets.splice(i, 1);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i -= 1) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      const alpha = Math.max(0, Math.min(1, p.life / (p.maxLife * 0.45)));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      const px = Math.round(p.x - p.size / 2);
      const py = Math.round(p.y - p.size / 2);
      ctx.fillRect(px, py, p.size, p.size);

      if (p.glow && alpha > 0.4) {
        ctx.globalAlpha = alpha * 0.35;
        ctx.fillRect(px - 2, py - 2, p.size + 4, p.size + 4);
      }
    }
    ctx.globalAlpha = 1;
  }
}
