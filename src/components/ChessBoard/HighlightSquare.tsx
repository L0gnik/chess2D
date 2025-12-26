import { forwardRef } from "react";
import { getRoundedTranslateValues } from "src/utils";

export const HighlightSquare = forwardRef<
    HTMLDivElement,
    { coords: [number, number] }
>(({ coords: [coordX, coordY] }, ref) => {
    const { translateX, translateY } = getRoundedTranslateValues(
        coordX,
        coordY
    );
    return (
        <div
            ref={ref}
            className="absolute size-[calc(100%/8)] bg-[#f5cc2a] opacity-50"
            style={{
                transform: `translate(${translateX}%, ${translateY}%)`,
            }}
        ></div>
    );
});
