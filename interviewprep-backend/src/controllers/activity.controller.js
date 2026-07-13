import { Activity } from "../models/activity.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";


const getActivities = asyncHandler(async (req, res) => {
  console.log("get activity API HIT!");
  const activities = await Activity.find({
    owner: req.user?._id
  })
    .sort({ createdAt: -1 })
    .limit(10);

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        activities,
        "Activities fetched successfully"
      )
    )
});

export { getActivities }