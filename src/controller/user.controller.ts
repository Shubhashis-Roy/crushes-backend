import ConnectionRequest from '../models/connectionRequest.model';
import { Request, Response } from 'express';
import { IUser } from '@/types/models/user';

export interface AuthenticatedRequest extends Request {
  user?: IUser;
}

const USER_SAFE_DATA = 'firstName lastName city photoUrl bio dateOfBirth gender';

// Get all the received connection request
const getReceivedConnection = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const loggedInUser = req.user;
    if (!loggedInUser) {
      res.status(401).json({ message: 'User is not logged in' });
      return;
    }

    const connectionReq = await ConnectionRequest.find({
      toUserId: loggedInUser._id,
      status: 'interested',
    }).populate('fromUserId', USER_SAFE_DATA);

    res.json({
      message: 'Data fetched succesfuly',
      data: connectionReq,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    res.status(400).json({ error: `Error in getReceivedConnection: ${message}` });
  }
};

// Get all the user connections
const getAllConnection = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const loggedInUser = req.user;
    if (!loggedInUser) {
      res.status(401).json({ message: 'User is not logged in' });
      return;
    }

    const connectionRes = await ConnectionRequest.find({
      $or: [
        { toUserId: loggedInUser._id, status: 'accepted' },
        { fromUserId: loggedInUser._id, status: 'accepted' },
      ],
    })
      .populate('fromUserId', USER_SAFE_DATA)
      .populate('toUserId', USER_SAFE_DATA);

    const data = connectionRes.map((row) => {
      if (row.fromUserId._id.toString() === loggedInUser._id.toString()) {
        return row.toUserId;
      }
      return row.fromUserId;
    });

    res.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    res.status(400).json({ error: `Error in getAllConnection: ${message}` });
  }
};

export { getAllConnection, getReceivedConnection };
