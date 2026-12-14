export const Button = ({
    className = "",
    size = "default",
    variant = "primary",
    href,
    children,
    ...props
}) => {
    const baseClasses = "relative inline-block overflow-hidden rounded-full font-medium cursor-pointer " +
        "transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary " +
        "disabled:opacity-50 disabled:cursor-not-allowed";
    const sizeClasses = {
        sm: "px-4 py-2 text-sm",
        default: "px-6 py-3 text-base",
        lg: "px-8 py-5 text-lg",
    }
    const variantClasses = {
        primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25",
        outline: "border border-border text-foreground hover:border-primary hover:text-primary",
    };

    const Component = href ? "a" : "button";

    return (
        <Component
            href={href}
            type={href ? "undefined" : "button"}
            className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
            {...props}
            >
            <span className="relative flex items-center justify-center gap-2">{children}</span>
        </Component>

    );

};