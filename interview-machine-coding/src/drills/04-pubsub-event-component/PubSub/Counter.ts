import { bus } from "./EventBus";

function Counter(el: HTMLElement): () => void {
  let count = 0;
  let bonusUnlocked = false;

  const render = () => {
    el.textContent = `Orders: ${count}${bonusUnlocked ? " (First-order bonus unlocked!)" : ""}`;
  };
  render();

  const unsubOrder = bus.on("order:created", () => {
    count += 1;
    render();
  });
  const unsubOnce = bus.once("order:created", () => {
    bonusUnlocked = true;
    render();
  });

  return () => {
    unsubOrder();
    unsubOnce();
  };
}

export default Counter;
