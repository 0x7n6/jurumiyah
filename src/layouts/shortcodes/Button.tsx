import React from "react";

const Button = ({
    label,
    link,
    style,
    rel,
}: {
    label: string;
    link: string;
    style?: string;
    rel?: string;
}) => {
    return (
        <a
            href={link}
            target="_blank"
            rel={`noopener noreferrer ${rel ? (rel === "follow" ? "" : rel) : "nofollow"
                }`}
            className={`bg-linear-to-br from-secondary to-tertiary btn ${style === "outline" ? "btn-outline-primary" : "btn-primary"
                }`}
        >
            {style === "outline" ? <span>{label}</span> : label}
        </a>
    );
};

export default Button;
