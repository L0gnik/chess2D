export const getExactTranslateValues = (
    mouseX: number,
    mouseY: number,
    element: HTMLElement,
    initialSize: number,
    divisions: number
): {
    translateX: number;
    translateY: number;
} => {
    const { width, height } = element.getBoundingClientRect();
    const boardXScale = initialSize / width;
    const boardYScale = initialSize / height;
    const translateX = (mouseX - width / divisions / 2) * boardXScale;
    const translateY = (mouseY - height / divisions / 2) * boardYScale;
    return {
        translateX,
        translateY,
    };
};
