// Moves the legs and the pole of a Hiker drawing. Each leg turns at the hip (34, 66) and the knee (34, 86).
export const createGait = (hiker) => {
  const body = hiker.querySelector('.hiker-body');
  const arm = hiker.querySelector('.pole-arm');
  const legs = [...hiker.querySelectorAll('.leg')].map((leg) => ({ leg, shin: leg.querySelector('.shin') }));
  let stride = 0.9;

  // `amount` is how far to walk, in radians of one pair of steps.
  return (amount) => {
    stride += amount;
    const reach = legs.map(({ leg, shin }, index) => {
      const phase = stride + index * Math.PI;
      const hip = -22 * Math.sin(phase);
      const knee = 5 + 32 * Math.max(Math.cos(phase), 0); // bends while the leg swings forward
      leg.setAttribute('transform', `rotate(${hip.toFixed(1)} 34 66)`);
      shin.setAttribute('transform', `rotate(${knee.toFixed(1)} 34 86)`);
      return 20 * Math.cos((hip * Math.PI) / 180) + 22 * Math.cos(((hip + knee) * Math.PI) / 180);
    });
    // Keeps the lower foot on the ground.
    body.setAttribute('transform', `translate(0 ${(42 - Math.max(...reach)).toFixed(1)})`);
    arm.setAttribute('transform', `rotate(${(7 * Math.sin(stride)).toFixed(1)} 37 38)`);
  };
};
