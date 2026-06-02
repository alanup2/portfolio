import { SVGProps } from 'react';

interface SVGRProps {
    title?: string;
    titleId?: string;
}

export default function SectionFlower({
    title,
    titleId,
    ...props
}: SVGProps<SVGSVGElement> & SVGRProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 25 29"
            aria-labelledby={titleId}
            {...props}
        >
            {title ? <title id={titleId}>{title}</title> : null}
            <g>
                <path d="M12.5 0L15.5 5L21 3L17.5 8L25 10L18.5 13L22 19L15.5 15.5L12.5 22L9.5 15.5L3 19L6.5 13L0 10L7.5 8L4 3L9.5 5Z" fill="currentColor" opacity="0.8" />
                <circle cx="12.5" cy="11" r="3" fill="currentColor" />
            </g>
        </svg>
    );
}
