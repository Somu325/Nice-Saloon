import './Card.css';

const Card = ({
    children,
    variant = 'default',
    hoverable = true,
    glass = false,
    className = ''
}) => {
    const cardClass = `card card-${variant} ${hoverable ? 'card-hoverable' : ''} ${glass ? 'glass' : ''} ${className}`;

    return (
        <div className={cardClass}>
            {children}
        </div>
    );
};

export default Card;
