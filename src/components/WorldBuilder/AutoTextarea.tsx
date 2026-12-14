import { useLayoutEffect, useRef, type TextareaHTMLAttributes } from "react";

// A text box that wraps long text and grows taller to show all of it, instead of
// cutting it off at the edge like a one-line input. With singleLine, Enter adds no line break.
export default function AutoTextarea({ singleLine, value, onKeyDown, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { value: string; singleLine?: boolean }) {
    const box = useRef<HTMLTextAreaElement>(null);

    useLayoutEffect(() => {
        const el = box.current;
        if (!el) return;
        const fit = () => {
            el.style.height = "auto";
            el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`;
        };
        fit();
        // The column can get narrower without the text changing (a smaller window), so refit then too.
        const watcher = new ResizeObserver(fit);
        watcher.observe(el);
        return () => watcher.disconnect();
    }, [value]);

    return (
        <textarea
            ref={box}
            rows={1}
            value={value}
            onKeyDown={(e) => {
                if (singleLine && e.key === "Enter") e.preventDefault();
                onKeyDown?.(e);
            }}
            {...rest}
        />
    );
}
