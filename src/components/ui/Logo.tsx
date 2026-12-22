/**
 * Farmwork brand logo — the leaf "F" mark, optionally paired with the wordmark.
 * Plain React with no hooks, so it renders statically from .astro files too.
 */

export const BRAND_DARK = '#0A1D17';
export const BRAND_CREAM = '#F7F4ED';

/** Vector trace of the leaf "F" mark (viewBox 0 0 400 527). */
export const LOGO_MARK_PATH =
  'M24.5 522.8C38.5 520.7 55.7 513.6 66.6 505.5C79.1 496.1 91.9 480.0 98.3 465.3C107.0 445.6 109.0 430.8 109.0 385.1C109.0 352.7 109.1 350.4 111.0 346.5C112.3 343.8 114.4 341.5 117.3 339.9L121.5 337.5L171.5 336.9C200.7 336.5 223.4 335.8 226.0 335.2C262.5 326.6 288.0 304.9 300.8 271.5C303.4 264.8 306.3 251.1 306.4 245.5C306.5 239.7 306.4 239.5 304.0 239.7C278.2 241.8 257.2 242.1 205.0 241.6C154.9 241.0 144.9 241.1 135.6 242.5C116.6 245.2 98.3 250.5 88.7 256.2C86.1 257.7 83.7 259.0 83.4 259.0C82.8 259.0 67.7 268.2 67.0 268.9C66.7 269.2 63.9 271.5 60.7 273.9C52.8 279.9 37.8 296.0 32.0 304.5C20.2 322.1 10.9 341.9 7.2 357.0C6.1 361.7 4.6 367.8 3.9 370.5C3.0 374.2 2.6 395.0 2.3 449.0C1.8 533.2 0.9 525.5 11.5 524.5C14.8 524.2 20.6 523.4 24.5 522.8ZM9.3 301.6C19.7 281.0 39.4 259.2 59.9 245.6C67.5 240.5 90.7 229.1 98.5 226.5C107.8 223.5 108.0 223.1 108.0 213.2C108.1 186.0 116.6 157.4 131.7 133.7C144.1 114.1 165.8 96.1 190.2 85.1C213.1 74.7 248.8 66.9 272.5 67.1C285.5 67.2 285.6 68.2 273.4 72.0C224.6 87.1 193.5 106.0 167.5 136.5C160.0 145.3 153.1 155.5 153.8 156.6C154.6 157.8 215.0 162.1 230.5 162.0C240.7 162.0 255.7 160.5 269.2 158.1C278.0 156.6 295.3 150.5 305.0 145.5C333.6 130.7 359.5 105.8 375.2 78.0C384.2 62.1 386.9 55.7 391.9 37.7C394.4 28.8 397.9 6.4 397.2 3.7C396.7 1.6 394.4 1.7 387.0 4.3C379.1 7.1 372.2 8.9 362.7 10.7C354.5 12.3 347.8 12.5 300.2 12.2C256.0 12.0 245.2 12.2 237.3 13.5C196.3 20.1 159.7 47.3 138.2 87.0C131.2 100.0 123.9 118.5 118.5 137.0C114.8 149.4 113.1 153.2 112.9 149.4C112.4 142.2 113.3 112.4 114.1 107.5C115.7 97.5 119.8 81.7 121.9 77.0C123.0 74.5 124.0 71.4 124.0 70.1L124.0 67.7L111.2 68.3C84.8 69.7 67.0 74.8 50.1 86.0C29.8 99.5 14.2 122.0 7.5 147.5C2.7 165.7 2.7 164.9 2.3 238.4C2.1 276.8 2.1 308.9 2.4 309.6C3.4 312.3 4.5 311.0 9.3 301.6Z';

interface LogoProps {
  /** Height of the badge in px. */
  size?: number;
  /** Show the "Farmwork." wordmark next to the badge. */
  showWordmark?: boolean;
  /** Font size of the wordmark (any CSS length). Defaults to size * 0.62px. */
  wordmarkSize?: string;
  /** Wordmark text colour. */
  textColor?: string;
  /** Colour of the "Farm" half of the wordmark. */
  accentColor?: string;
  /** Cream badge with dark mark — for dark backgrounds. */
  inverted?: boolean;
  className?: string;
}

export function LogoMark({ size = 40, title = '', inverted = false }: { size?: number; title?: string; inverted?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      style={{ display: 'block', flexShrink: 0 }}
    >
      <rect width="512" height="512" rx="112" fill={inverted ? BRAND_CREAM : BRAND_DARK} />
      <path transform="translate(127 86) scale(0.645)" fill={inverted ? BRAND_DARK : BRAND_CREAM} d={LOGO_MARK_PATH} />
    </svg>
  );
}

export default function Logo({
  size = 40,
  showWordmark = true,
  wordmarkSize,
  textColor = 'var(--text-primary)',
  accentColor = 'var(--primary)',
  inverted = false,
  className,
}: LogoProps) {
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', gap: `${Math.round(size * 0.28)}px` }}
    >
      <LogoMark size={size} inverted={inverted} />
      {showWordmark && (
        <span
          style={{
            fontFamily: "'Figtree', system-ui, sans-serif",
            fontSize: wordmarkSize ?? `${Math.round(size * 0.62)}px`,
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            color: textColor,
          }}
        >
          <span style={{ color: accentColor }}>Farm</span>work.
        </span>
      )}
    </span>
  );
}
