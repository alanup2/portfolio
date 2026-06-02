import { ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Variant } from '../types';
import { cn } from '../lib/utils';

type Props = {
    as?: 'link' | 'button';
    loading?: boolean;
    icon?: boolean;
    children: ReactNode | ReactNode[];
    className?: string;
    variant?: Variant;
} & (ComponentProps<typeof Link> | ButtonHTMLAttributes<HTMLButtonElement>);

export default function Button({
    loading,
    variant,
    className,
    children,
    as = 'link',
    icon = false,
    ...rest
}: Props) {
    const variantClasses =
        {
            primary: 'bg-primary text-primary-foreground hover:opacity-90',
            secondary: 'bg-secondary text-secondary-foreground hover:opacity-90',
            success: 'bg-green-500 text-white hover:bg-green-600',
            warning: 'bg-orange-500 text-white hover:bg-orange-600',
            danger: 'bg-destructive text-destructive-foreground hover:bg-destructive/70',
            info: 'bg-blue-500 text-white hover:bg-blue-600',
            light: 'bg-background-light text-foreground hover:bg-background-light/80',
            dark: 'bg-foreground text-background hover:bg-foreground/80',
            link: 'text-foreground hover:text-primary',
            'no-color': '',
        }[variant || 'primary'];

    const iconClasses = cn(
        'min-w-9 aspect-square text-xl p-0 inline-flex items-center justify-center rounded-md',
        variantClasses,
    );

    const buttonClasses = cn(
        'group h-12 px-8 inline-flex justify-center items-center gap-2 text-lg uppercase font-anton tracking-widest outline-none transition-colors relative overflow-hidden',
        variantClasses,
        { [iconClasses]: icon },
        className,
    );

    const inner = (
        <>
            {variant !== 'link' && (
                <span className="absolute top-[200%] left-0 right-0 h-full bg-white rounded-[50%] group-hover:top-0 transition-all duration-500 scale-150" />
            )}
            <span className="z-[1]">{children}</span>
        </>
    );

    if (as === 'link') {
        const props = rest as ComponentProps<typeof Link>;
        if (props.target === '_blank') {
            return (
                <a className={buttonClasses} {...(props as any)} href={props.to?.toString() || '#'}>
                    {inner}
                </a>
            );
        }
        return (
            <Link className={buttonClasses} {...props} to={props.to || '#'}>
                {inner}
            </Link>
        );
    }

    return (
        <button className={buttonClasses} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
            {inner}
        </button>
    );
}
