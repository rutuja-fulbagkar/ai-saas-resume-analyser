import JWT from 'jsonwebtoken';
import User from '../../models/authModels/User.js';

const JWT_SECRET = process.env.JWT_SECRET || 'myStrongSecret123!@#';

const getToken = (req) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }

  if (req.cookies?.token) {
    return req.cookies.token;
  }

  return null;
};

// focused on authenticating users, checking roles, and authorizing access to specific routes
export const requireSignIn = async (req, res, next) => {
  try {
    const token = getToken(req);

    if (!token) {
      if (req.method === 'POST' && req.path === '/') {
        return next();
      }
      return res.status(401).json({ message: 'Authorization token not provided.' });
    }

    const decode = JWT.verify(token, JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    console.error(error);

    if (req.method === 'POST' && req.path === '/') {
      return next();
    }

    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

//  Dynamic Role Permission Middleware
export const checkRole = (roles) => {
  return async (req, res, next) => {
    try {
      const token = getToken(req);
      if (!token) {
        return res.status(403).json({ message: 'Access denied. No token provided.' });
      }

      const decoded = JWT.verify(token, JWT_SECRET);
      req.user = decoded;

      const user = await User.findById(req.user.id);

      if (!user) {
        return res.status(404).json({ message: 'User not found.' });
      }

      if (roles.includes(user.role)) {
        next();
      } else {
        return res.status(403).json({ message: `Access denied. Allowed roles: ${roles.join(', ')}.` });
      }
    } catch (error) {
      console.error('Error in checkRole middleware:', error);
      return res.status(500).json({ message: 'Server error.' });
    }
  };
};

export const isCustomer = async (req, res, next) => {
  try {
    const token = getToken(req);
    if (!token) {
      return res.status(403).json({ message: 'Access denied. No token provided.' });
    }

    const decoded = JWT.verify(token, JWT_SECRET);
    req.user = decoded;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (user.role === 'customer') {
      next();
    } else {
      return res.status(403).json({ message: 'Access denied. Customer role required.' });
    }
  } catch (error) {
    console.error('Error in isCustomer middleware:', error);
    return res.status(500).json({ message: 'Server error.' });
  }
};
