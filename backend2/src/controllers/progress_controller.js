import { Progress } from "../model/Progress.js";
import { asynchandler } from "../utils/Asynchandler.js";
import { Apiresponse } from "../utils/Apiresponse.js";



export const addProgress = asynchandler(async (req, res) => {
  const progress = await Progress.create({
    user: req.user._id,
    ...req.body,
  });

  return res
    .status(201)
    .json(new Apiresponse(201, progress, "Progress added"));
});


export const getProgressHistory = asynchandler(async (req, res) => {
  const history = await Progress.find({ user: req.user._id }).sort({
    date: -1,
  });

  return res
    .status(200)
    .json(new Apiresponse(200, history, "Progress history fetched"));
});
