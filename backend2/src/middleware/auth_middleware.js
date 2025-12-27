import jwt from "jsonwebtoken";
import { User } from "../model/User.js";
import { Apierror } from "../utils/Apierror.js";
import { asynchandler } from "../utils/Asynchandler.js";

export const verifyJWT = asynchandler(async (req, res, next) => {
  try {
    // 1️⃣ Token get karo (cookie ya header se)
    const token =
  req.cookies?.accesstoken ||
  req.cookies?.accessToken ||   // 🔥 ADD THIS
  req.header("Authorization")?.replace("Bearer ", "");


    if (!token) {
      throw new Apierror(401, "Unauthorized request, token nhi mila");
    }

    // 2️⃣ Verify token
    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET
    );

    // 3️⃣ User fetch karo
    const user = await User.findById(decoded._id).select(
      "-password -refreshtoken"
    );

    if (!user) {
      throw new Apierror(401, "Invalid access token");
    }
   console.log("verify ho raha hai")
    // 4️⃣ Attach user to request
    req.user = user;

    next();
  } catch (err) {
    console.log("verifyjwt hua hi nhi")
    throw new Apierror(401, err?.message || "Invalid or expired token");
  }
});
