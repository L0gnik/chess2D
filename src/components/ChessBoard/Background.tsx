type BackgroundProps = { url: string };
export const Background = ({ url }: BackgroundProps) => {
    return (
        <div
            style={{ backgroundImage: `url(${url})` }}
            className="size-full bg-no-repeat bg-contain"
        />
    );
};
