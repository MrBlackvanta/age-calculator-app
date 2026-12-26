let moved: Element[] = [];

export function installAnimate() {
  moved = [];
  Element.prototype.getAnimations = () => [];
  Element.prototype.animate = function (this: Element) {
    moved.push(this);
    return {} as Animation;
  };
}

export function takeMoved() {
  const elements = moved;
  moved = [];
  return elements;
}
