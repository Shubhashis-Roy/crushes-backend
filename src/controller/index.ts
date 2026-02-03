import { register, login, logout } from './auth.controller';
import { getChatUsersList, chatting } from './chat.controller';
import { getUserProfile, updateProfile, deleteUser } from './profile.controller';
import { sendConnection, reviewConnection, deleteIgnoredRejectedUsers } from './request.controller';
import { getAllConnection, getReceivedConnection } from './user.controller';
import { getFeed } from './feed.controller';
import { healthCheck } from './health.controller';

export {
  register,
  login,
  logout,
  deleteUser,
  getChatUsersList,
  chatting,
  getUserProfile,
  updateProfile,
  sendConnection,
  reviewConnection,
  getFeed,
  getAllConnection,
  getReceivedConnection,
  deleteIgnoredRejectedUsers,
  healthCheck,
};
