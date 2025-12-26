export const getCoordsByMousePosition = (
    mouseX: number,
    mouseY: number,
    element: HTMLElement,
    divisions: number
): { coordX: number; coordY: number } => {
    const sizes = element.getBoundingClientRect();
    const coordX = Math.floor((mouseX / sizes.height) * divisions);
    const coordY = Math.floor((mouseY / sizes.width) * divisions);
    return { coordX, coordY };
};
