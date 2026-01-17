import PropTypes from 'prop-types';
import styles from './Card.module.css';

const Card = ({
  header,
  children,
  footer,
  hoverable = false,
  className = '',
  ...rest
}) => {
  const cardClasses = [
    styles.card,
    hoverable && styles['card--hoverable'],
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClasses} {...rest}>
      {header && (
        <div className={styles.card__header}>
          {header}
        </div>
      )}
      
      <div className={styles.card__body}>
        {children}
      </div>
      
      {footer && (
        <div className={styles.card__footer}>
          {footer}
        </div>
      )}
    </div>
  );
};

Card.propTypes = {
  header: PropTypes.node,
  children: PropTypes.node.isRequired,
  footer: PropTypes.node,
  hoverable: PropTypes.bool,
  className: PropTypes.string,
};

export default Card;
