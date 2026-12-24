/** Same contract as the frontend's `fireEvent` (`common/dom/fire_event.ts`). */
export const fireEvent = <T>(
  node: EventTarget,
  type: string,
  detail: T,
): void => {
  node.dispatchEvent(
    new CustomEvent<T>(type, { bubbles: true, composed: true, detail }),
  );
};
