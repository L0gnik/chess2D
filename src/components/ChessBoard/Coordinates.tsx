type CoordinatesProps = {
    xCoords: string[];
    yCoords: string[];
    dark: string;
    light: string;
};
export const Coordinates = ({ xCoords, yCoords, dark, light }: CoordinatesProps) => {
    return (
        <svg viewBox="0 0 100 100" className="absolute inset-0">
            {yCoords.map((y, i) => (
                <text
                    key={y}
                    fontSize={2.8}
                    x={0.75}
                    y={3.75 + 12.5 * (7 - i)}
                    fill={i % 2 ? dark : light}
                    className="font-semibold select-none"
                >
                    {y}
                </text>
            ))}
            {xCoords.map((x, i) => (
                <text
                    key={x}
                    fontSize={2.8}
                    y={99}
                    x={9.9 + 12.5 * i}
                    fill={i % 2 ? dark : light}
                    className="font-semibold select-none"
                >
                    {x}
                </text>
            ))}
        </svg>
    );
};
