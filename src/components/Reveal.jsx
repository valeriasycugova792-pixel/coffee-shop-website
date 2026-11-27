import { useInView } from '../hooks/useInView.js';

// Обёртка, которая плавно показывает содержимое при прокрутке.
// variant: 'left' | 'right' | 'scale' — направление появления.
export default function Reveal({ as: Tag = 'div', variant, delay = 0, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView();
  const classes = ['rv', variant && `rv--${variant}`, inView && 'is-visible', className].filter(Boolean).join(' ');
  const finalStyle = delay ? { ...style, transitionDelay: `${delay}s` } : style;

  return (
    <Tag ref={ref} className={classes} style={finalStyle} {...rest}>
      {children}
    </Tag>
  );
}
