const DEFAULT_JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";
const DEFAULT_REMEMBER_ME_JWT_EXPIRES_IN = process.env.JWT_REMEMBER_ME_EXPIRES_IN || "30d";

// I implemented Remember Me as part of the login flow. 
// The frontend sends a rememberMe boolean with the login request. 
// The backend uses a utility (authToken.js) 
// to determine the JWT expiration time and cookie lifetime.
//  If rememberMe is true, both the JWT and the HTTP-only cookie are long-lived,
//  such as 30 days. Otherwise, a short-lived session is created. 
// I kept the expiration logic in a separate utility to avoid duplication and make it easy to maintain.

export const getAuthTokenConfig = (rememberMe = false) => {
  const expiresIn = rememberMe
    ? DEFAULT_REMEMBER_ME_JWT_EXPIRES_IN
    : DEFAULT_JWT_EXPIRES_IN;

  const cookieMaxAge = rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;

  return {
    expiresIn,
    cookieMaxAge,
  };
};

export const getCookieOptions = (rememberMe = false) => {
  const { cookieMaxAge } = getAuthTokenConfig(rememberMe);

  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: cookieMaxAge,
  };
};
