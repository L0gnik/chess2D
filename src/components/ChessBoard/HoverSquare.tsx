import { forwardRef } from "react";
import { getRoundedTranslateValues } from "src/utils";

export const HoverSquare = forwardRef<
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
            className="absolute size-[calc(100%/8)]"
            style={{
                transform: `translate(${translateX}%, ${translateY}%)`,
            }}
        >
            <svg viewBox="0 0 100 100">
                <rect
                    width="100"
                    height="100"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.65)"
                    strokeWidth="10"
                ></rect>
            </svg>
        </div>
    );
});
