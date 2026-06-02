import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ReactNode, MouseEvent } from 'react';

interface Props {
    href: string;
    children: ReactNode;
    className?: string;
    back?: boolean;
    onClick?: () => void;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
}

export default function TransitionLink({
    href,
    children,
    className,
    back = false,
    onClick,
    onMouseEnter,
    onMouseLeave,
}: Props) {
    const navigate = useNavigate();

    const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();

        gsap.set('.page-transition', { yPercent: 100 });
        gsap.set('.page-transition--inner', { yPercent: 100 });

        const tl = gsap.timeline();

        tl.to('.page-transition', {
            yPercent: 0,
            duration: 0.3,
        });

        tl.then(() => {
            if (back) {
                navigate(-1);
            } else if (href) {
                navigate(href);
            } else if (onClick) {
                onClick();
            }
        });
    };

    return (
        <a
            href={href}
            className={className}
            onClick={handleLinkClick}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            {children}
        </a>
    );
}
