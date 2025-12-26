const xCoords = ["a", "b", "c", "d", "e", "f", "g", "h"];
const yCoords = ["1", "2", "3", "4", "5", "6", "7", "8"];
export const getChessPosition = (
    x: number,
    y: number,
    flipped: boolean = false
): string => {
    const xCoord = xCoords[x];
    const yCoord = yCoords[7 - y];
    return `${xCoord}${yCoord}`;
};
