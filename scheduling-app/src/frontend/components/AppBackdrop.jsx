import { memo } from "react";
import PixelSnow from "./PixelSnow";

// The falling pixel snow that fills the page background behind everything.
//
// It only shows in the gaps between the panes: each pane, the sidebar and the top
// bar paint their own (near-)opaque surface over it. The snow falls on pure black
// (.app-backdrop in index.css); on a browser without WebGL2 PixelSnow draws
// nothing and just the black shows.
//
// Layering: .app-backdrop (index.css) is position fixed with z-index -1. AppLayout's
// root is not a stacking context and paints no background of its own, so this
// sits above the body's --color-bg and below all in-flow content.
//
// memo with no props: AppLayout re-renders every second for the sidebar clock, and
// without it the snow would re-render (and re-apply its settings) on every tick.
//
// To remove the feature: delete this file, PixelSnow.jsx and PixelSnow.css, drop
// the <AppBackdrop /> line in layout/AppLayout.jsx, and remove the .app-backdrop
// rule from index.css.
export const AppBackdrop = memo(function AppBackdrop() {
  return (
    <div className="app-backdrop" aria-hidden="true">
      <PixelSnow
        color="#ffffff"
        variant="snowflake"
        density={0.75}
        speed={0.2}
        wind={0.2}
        flakeSize={1}
        pixelSize={2}
        glow={0.45}
        mouseInteraction={false}
        sway={0.7}
        twinkle={0.3}
        accumulate
        depth={1}
        opacity={0.55}
      />
    </div>
  );
});
