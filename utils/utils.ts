import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
const SECRET = process.env.SECRET as string;

export function authenticate(req: Request, res: Response, next: NextFunction) {
  if (req.url.startsWith("/health") || req.url.startsWith("/sign-up") || req.url.startsWith("/sign-in")) {
    next();
  } else {
    const token = req.headers["authorization"]?.split(" ")[1];
    if (!token) {
      return res.status(401).end();
    }
    try {
      const decoded = jwt.verify(token, SECRET);
      req.user = decoded;
      next();
    }
    catch (err) {
      console.log("Verfication Failed");
      return res.status(401).end();
    }
  }
}
