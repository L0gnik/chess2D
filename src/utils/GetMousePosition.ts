export const getMousePosition = (
    clientX: number,
    clientY: number,
    element: HTMLElement
): {
    mouseX: number;
    mouseY: number;
} => {
    const sizes = element.getBoundingClientRect();
    const mouseX = clientX - sizes.left;
    const mouseY = clientY - sizes.top;
    return { mouseX, mouseY };
};
