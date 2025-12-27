// import { User } from "../model/User.js";
// import { asynchandler } from "../utils/Asynchandler.js";
// import { Apierror } from "../utils/Apierror.js";
// import { Apiresponse } from "../utils/Apiresponse.js";

// const accessoptions = {
//   httpOnly: true,
//   secure: false,        // 🔥 MUST BE FALSE on localhost
//   sameSite: "lax",
//   maxAge: 15 * 60 * 1000,
// };

// const refreshoptions = {
//   httpOnly: true,
//   secure: false,        // 🔥 MUST BE FALSE on localhost
//   sameSite: "lax",
//   maxAge: 7 * 24 * 60 * 60 * 1000,
// };


// const generateaccessandresfreshtoken = async (userid) => {
//   try {
//     const user = await User.findById(userid);
//     const accesstoken = user.generateAccessToken();
//     const refreshtoken = user.generateRefreshToken();

//     user.refreshtoken = refreshtoken;
//     await user.save({ validateBeforeSave: false });

//     return { accesstoken, refreshtoken };
//   } catch {
//     throw new Apierror(500, "Token generation failed");
//   }
// };

// export const register = asynchandler(async (req, res) => {
//   const { name, email, password } = req.body;

//   if (!name || !email || !password) {
//     throw new Apierror(400, "All fields are required");
//   }

//   const existuser = await User.findOne({ email });
//   if (existuser) {
//     throw new Apierror(409, "User already exists");
//   }

//   const user = await User.create({ name, email, password });

//   const createduser = await User.findById(user._id).select("-password -refreshtoken");

//   const { accesstoken, refreshtoken } =
//     await generateaccessandresfreshtoken(createduser._id);
   
//     console.log("register successfully")

//   return res
//     .status(201)
//     .cookie("accessToken", accesstoken, accessoptions)
//     .cookie("refreshToken", refreshtoken, refreshoptions)
//     .json(
//       new Apiresponse(
//         201,
//         { user: createduser },
//         "User registered successfully"
//       )
//     );
// });

// export const login = asynchandler(async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });
//   if (!user || !(await user.ispasswordcorrect(password))) {
//     throw new Apierror(401, "Invalid credentials");
//   }

//   const loggedInUser = await User.findById(user._id).select(
//     "-password -refreshtoken"
//   );

//   const { accesstoken, refreshtoken } =
//     await generateaccessandresfreshtoken(user._id);

//    console.log("login successfully",);
//    console.log("access token:", accesstoken);   
//    console.log("refresh token:", refreshtoken);

//   return res
//     .status(200)
//     .cookie("accessToken", accesstoken, accessoptions)
// .cookie("refreshToken", refreshtoken, refreshoptions)

//     .json(
//       new Apiresponse(
//         200,
//         { user: loggedInUser },
//         "User logged in successfully"
//       )
//     );
// });

// export const logout = asynchandler(async (req, res) => {
//   await User.findByIdAndUpdate(req.user._id, {
//     $set: { refreshtoken: null },
//   });

//   return res
//     .status(200)
//     .clearCookie("accesstoken", accessoptions)
//     .clearCookie("refreshtoken", refreshoptions)
//     .json(new Apiresponse(200, null, "User logged out successfully"));
// });

// export const getMe = asynchandler(async (req, res) => {
//   return res.status(200).json(
//     new Apiresponse(
//       200,
//       { user: req.user },
//       "User authenticated"
//     )
//   );
// });

import { User } from "../model/User.js";
import { asynchandler } from "../utils/Asynchandler.js";
import { Apierror } from "../utils/Apierror.js";
import { Apiresponse } from "../utils/Apiresponse.js";

const accessoptions = {
  httpOnly: true,
  secure: false,        // 🔥 MUST BE FALSE on localhost
  sameSite: "lax",
  maxAge: 15 * 60 * 1000,
};

const refreshoptions = {
  httpOnly: true,
  secure: false,        // 🔥 MUST BE FALSE on localhost
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const generateaccessandresfreshtoken = async (userid) => {
  try {
    const user = await User.findById(userid);
    const accesstoken = user.generateAccessToken();
    const refreshtoken = user.generateRefreshToken();

    user.refreshtoken = refreshtoken;
    await user.save({ validateBeforeSave: false });

    return { accesstoken, refreshtoken };
  } catch {
    throw new Apierror(500, "Token generation failed");
  }
};

export const register = asynchandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new Apierror(400, "All fields are required");
  }

  const existuser = await User.findOne({ email });
  if (existuser) {
    throw new Apierror(409, "User already exists");
  }

  const user = await User.create({ name, email, password });

  const createduser = await User.findById(user._id).select("-password -refreshtoken");

  const { accesstoken, refreshtoken } =
    await generateaccessandresfreshtoken(createduser._id);
   
  console.log("register successfully");

  return res
    .status(201)
    .cookie("accessToken", accesstoken, accessoptions)
    .cookie("refreshToken", refreshtoken, refreshoptions)
    .json(
      new Apiresponse(
        201,
        { user: createduser },
        "User registered successfully"
      )
    );
});

export const login = asynchandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.ispasswordcorrect(password))) {
    throw new Apierror(401, "Invalid credentials");
  }

  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshtoken"
  );

  const { accesstoken, refreshtoken } =
    await generateaccessandresfreshtoken(user._id);

  console.log("login successfully");
  console.log("access token:", accesstoken);   
  console.log("refresh token:", refreshtoken);

  return res
    .status(200)
    .cookie("accessToken", accesstoken, accessoptions)
    .cookie("refreshToken", refreshtoken, refreshoptions)
    .json(
      new Apiresponse(
        200,
        { user: loggedInUser },
        "User logged in successfully"
      )
    );
});

export const logout = asynchandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, {
    $set: { refreshtoken: null },
  });

  return res
    .status(200)
    .clearCookie("accessToken", accessoptions) // Fixed: "accessToken" (was "accesstoken")
    .clearCookie("refreshToken", refreshoptions) // Fixed: "refreshToken"
    .json(new Apiresponse(200, null, "User logged out successfully"));
});

export const getMe = asynchandler(async (req, res) => {
  return res.status(200).json(
    new Apiresponse(
      200,
      { user: req.user },
      "User authenticated"
    )
  );
});