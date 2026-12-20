/** Navy frame for the 3D illustrations so they read well in both themes. */
export default function IllustrationFrame({ src, alt, className = '', children, priority = false }) {
  return (
    <figure className={`relative overflow-hidden rounded-xl border border-navy-2 bg-navy shadow-pop ${className}`}>
      <img
        src={src}
        alt={alt}
        width="1344"
        height="756"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="block h-auto w-full"
      />
      {children}
    </figure>
  );
}
