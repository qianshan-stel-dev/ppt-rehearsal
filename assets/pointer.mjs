// Pass local, unscaled stage coordinates. Call point again when the camera moves.
export function makePointer(stage, {color = '#1261a0', halo = '#fff'} = {}) {
  const doc = stage.ownerDocument;
  const create = name => doc.createElementNS('http://www.w3.org/2000/svg', name);
  const svg = create('svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'display:none;position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5';
  const arrow = create('g');
  for (const [stroke,width] of [[halo,9],[color,5]]) {
    const path = create('path');
    path.setAttribute('d','M -70 0 H 0 M -15 -12 L 0 0 L -15 12');
    path.setAttribute('fill','none');
    path.setAttribute('stroke',stroke);
    path.setAttribute('stroke-width',String(width));
    path.setAttribute('stroke-linecap','round');
    path.setAttribute('stroke-linejoin','round');
    arrow.append(path);
  }
  svg.append(arrow);
  stage.append(svg);
  const directions = {left:[1,0,0],right:[-1,0,180],above:[0,1,90],below:[0,-1,270]};
  function hide() { svg.style.display='none'; return false; }
  function point(target, avoid = []) {
    if (!target || target.visible === false) return hide();
    const {x,y,r=0,side='left'} = target;
    const w=stage.clientWidth,h=stage.clientHeight;
    if (![x,y,r].every(Number.isFinite) || r<0 || x<0 || y<0 || x>w || y>h || !w || !h) return hide();
    const scale=Math.min(w/1920,h/1080);
    for (const name of new Set([side,...Object.keys(directions)])) {
      if (!Object.hasOwn(directions,name)) continue;
      const [dx,dy,angle]=directions[name];
      const tx=x-dx*(r+12*scale),ty=y-dy*(r+12*scale);
      const cx=tx-dx*35*scale,cy=ty-dy*35*scale;
      const rx=(dx?41:18)*scale,ry=(dy?41:18)*scale;
      if (cx-rx<0 || cy-ry<0 || cx+rx>w || cy+ry>h) continue;
      if (avoid.some(a=>cx+rx>a.x && cy+ry>a.y && cx-rx<a.x+a.width && cy-ry<a.y+a.height)) continue;
      arrow.setAttribute('transform', 'translate('+tx+' '+ty+') rotate('+angle+') scale('+scale+')');
      svg.style.display='block';
      return true;
    }
    return hide();
  }
  return {point,hide,remove:()=>svg.remove()};
}
