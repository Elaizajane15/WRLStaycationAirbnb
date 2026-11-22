import { useInView } from "./useInView";

// Wrapper that animates its children in on scroll.
// variant: up | left | right | zoom | fade
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView({ once: false });
  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant}${inView ? ' in' : ''}${className ? ' ' + className : ''}`}
      style={{ '--d': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
