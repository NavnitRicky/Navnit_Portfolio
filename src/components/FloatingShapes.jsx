/**
 * Small CSS 3D shapes floating at the hero edges — a metallic ring, a
 * wireframe cube and a diamond. Pure CSS (preserve-3d + keyframes), no
 * WebGL. They live in the hero's background layer, behind the copy and
 * the photo, at low opacity, and are hidden below the lg breakpoint so
 * they never crowd content on small screens.
 */
export function FloatingShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      {/* Metallic ring — top right, above the portrait */}
      <div className="animate-float-y absolute right-[4%] top-[10%]">
        <div className="animate-spin-ring h-[104px] w-[104px] rounded-full border border-accent/30 [background:radial-gradient(circle_at_35%_30%,rgba(245,243,239,0.14),transparent_55%)]" />
      </div>
      {/* Wireframe cube — bottom left */}
      <div className="animate-float-y absolute bottom-[20%] left-[3%]" style={{ animationDelay: '1.4s' }}>
        <div className="animate-spin-3d relative h-[72px] w-[72px] [transform-style:preserve-3d]">
          <span className="absolute inset-0 border border-fg/25 [transform:translateZ(36px)]" />
          <span className="absolute inset-0 border border-fg/20 [transform:rotateX(90deg)_translateZ(36px)]" />
          <span className="absolute inset-0 border border-accent/30 [transform:rotateY(90deg)_translateZ(36px)]" />
        </div>
      </div>
      {/* Diamond — bottom right, below the portrait */}
      <div className="animate-float-y absolute bottom-[8%] right-[9%]" style={{ animationDelay: '2.6s' }}>
        <div className="animate-spin-slower h-11 w-11 rotate-45 border border-accent/40 bg-accent/[0.06]" />
      </div>
      {/* Small ring — top left, above the label */}
      <div className="animate-float-y absolute left-[5%] top-[6%]" style={{ animationDelay: '0.8s' }}>
        <div className="animate-spin-ring h-14 w-14 rounded-full border border-fg/20" />
      </div>
    </div>
  )
}
