export function BrandLogo({ placement = 'header', tone = 'light' }) {
  const width = placement === 'header' ? '246' : '360';
  const height = placement === 'header' ? '59.2222' : '86.6667';
  const src = tone === 'dark' ? '/logo/logo-brand-lockup.svg' : '/logo-brand-lockup-light.svg';

  return (
    <img
      data-brand-logo={placement}
      className={`rivanta-brand-logo rivanta-${placement}-logo`}
      src={src}
      width={width}
      height={height}
      alt="Rivanta"
    />
  );
}
