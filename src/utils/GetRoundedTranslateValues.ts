export const getRoundedTranslateValues = (
    coordX: number,
    coordY: number
): {
    translateX: number;
    translateY: number;
} => {
    const translateX = coordX * 100;
    const translateY = coordY * 100;
    return {
        translateX,
        translateY,
    };
};
