import ConnectionRequest from '../models/connectionRequest.model';
import User from '../models/user.model';
import { Request, Response } from 'express';

// User should not see
//0. his own card
//1. his connections
//2. ignored people
//3. already sent the connection req
const USER_SAFE_DATA = 'firstName lastName city photoUrl bio dateOfBirth gender';

const getFeed = async (req: Request, res: Response) => {
  try {
    const loggedInUser = req.user;

    if (!loggedInUser) return;

    const page = parseInt(req.query.page as string) || 1;
    let limit = parseInt(req.query.limit as string) || 5;

    limit = limit > 40 ? 40 : limit;

    const skip = (page - 1) * limit;

    // Find all connection req(send + received)
    const connectionReq = await ConnectionRequest.find({
      $or: [{ fromUserId: loggedInUser._id }, { toUserId: loggedInUser._id }],
    }).select('fromUserId toUserId');
    // .populate("fromUserId", "firstName")
    // .populate("toUserId", "firstName");

    const hideUsersFromFeed = new Set();

    connectionReq.forEach((req) => {
      hideUsersFromFeed.add(req.fromUserId.toString());
      hideUsersFromFeed.add(req.toUserId.toString());
    });

    const users = await User.find({
      $and: [{ _id: { $nin: Array.from(hideUsersFromFeed) } }, { _id: { $ne: loggedInUser._id } }],
    })
      .select(USER_SAFE_DATA)
      .skip(skip)
      .limit(limit);

    res.json({
      message: 'Feed users',
      data: users,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    res.status(400).json({
      message: message,
    });
  }
};

export { getFeed };
