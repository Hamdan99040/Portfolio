/** Keep the canonical host on the working site until a custom domain is verified. */
const productionUrl = process.env.PORTFOLIO_CANONICAL_URL || 'https://portfolio-hazel-tau-36.vercel.app';

export const siteUrl = new URL('/', productionUrl).href;
export const profileName = 'Muhammad Hamdan Yaseen';
export const profileTitle = 'Muhammad Hamdan Yaseen | Software QA Engineer';
export const profileDescription = 'Hamdan Yaseen is a Software Quality Assurance (SQA) engineer and full-stack developer in Pakistan, with web, API, automation and performance testing experience.';
export const socialImage = new URL('avatar.jpg', siteUrl).href;
export const profileLinks = [
  'https://github.com/Hamdan99040',
  'https://www.linkedin.com/in/hamdan-yaseen-27b7b2258/',
];
