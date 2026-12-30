/** Paths on the IISRR backend, relative to API_BASE_URL. See docs/api-integration.md. */
export const endpoints = {
  homepage: "/homepage",
  gallery: "/gallery",
  heroSlides: "/hero-slides",
  contact: "/contact",
};
/** Accounts and courses, relative to NEXT_PUBLIC_ACCOUNT_API_URL. */
export const accountEndpoints = {
  register: "/auth/register",
  verifyRegistration: "/auth/register/verify",
  login: "/auth/login",
  loginCode: "/auth/login/otp",
  verifyLoginCode: "/auth/login/otp/verify",
  refresh: "/auth/refresh",
  logout: "/auth/logout",
  me: "/auth/me",
  courses: "/courses",
  enrollments: "/enrollments",
  ownEnrollments: "/enrollments/me",
};
