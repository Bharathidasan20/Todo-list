// module.exports = Object.freeze({
//   getAllUsers: async (req, res) => {
//     try {
//       const users = await userService.getAllUsers();
//       res.json(users);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   getUserById: async (req, res) => {
//     try {
//       const user = await userService.getUserById(req.params.id);
//       if (!user) {
//         return res.status(404).json({ message: "User not found" });
//       }
//       res.json(user);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   createUser: async (req, res) => {
//     try {
//       const newUser = await userService.createUser(req.body);
//       res.status(201).json(newUser);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   updateUser: async (req, res) => {
//     try {
//       const updatedUser = await userService.updateUser(req.params.id, req.body);
//       res.json(updatedUser);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   deleteUser: async (req, res) => {
//     try {
//       const deletedUser = await userService.deleteUser(req.params.id);
//       res.json(deletedUser);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   registerUser: async (req, res) => {
//     try {
//       const registeredUser = await userService.registerUser(req.body);
//       res.status(201).json(registeredUser);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   loginUser: async (req, res) => {
//     try {
//       const token = await userService.loginUser(req.body);
//       res.json({ token });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   logoutUser: async (req, res) => {
//     try {
//       await userService.logoutUser(req.user.id);
//       res.json({ message: "Logged out successfully" });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   getUserProfile: async (req, res) => {
//     try {
//       const profile = await userService.getUserProfile(req.user.id);
//       res.json(profile);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   updateUserProfile: async (req, res) => {
//     try {
//       const updatedProfile = await userService.updateUserProfile(
//         req.user.id,
//         req.body,
//       );
//       res.json(updatedProfile);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   changePassword: async (req, res) => {
//     try {
//       await userService.changePassword(req.user.id, req.body);
//       res.json({ message: "Password changed successfully" });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   forgotPassword: async (req, res) => {
//     try {
//       await userService.forgotPassword(req.body.email);
//       res.json({ message: "Password reset email sent successfully" });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   resetPassword: async (req, res) => {
//     try {
//       await userService.resetPassword(req.body.token, req.body.newPassword);
//       res.json({ message: "Password reset successfully" });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   getCurrentUser: async (req, res) => {
//     try {
//       const currentUser = await userService.getCurrentUser(req.user.id);
//       res.json(currentUser);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   searchUsers: async (req, res) => {
//     try {
//       const users = await userService.searchUsers(req.query.q);
//       res.json(users);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   uploadAvatar: async (req, res) => {
//     try {
//       const avatarUrl = await userService.uploadAvatar(req.user.id, req.file);
//       res.json({ avatarUrl });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   getAvatar: async (req, res) => {
//     try {
//       const avatar = await userService.getAvatar(req.params.id);
//       if (!avatar) {
//         return res.status(404).json({ message: "Avatar not found" });
//       }
//       res.json({ avatarUrl: avatar });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   deleteAvatar: async (req, res) => {
//     try {
//       await userService.deleteAvatar(req.params.id);
//       res.json({ message: "Avatar deleted successfully" });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   getUserStats: async (req, res) => {
//     try {
//       const stats = await userService.getUserStats(req.user.id);
//       res.json(stats);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   getRecentActivities: async (req, res) => {
//     try {
//       const activities = await userService.getRecentActivities(req.user.id);
//       res.json(activities);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   deactivateUser: async (req, res) => {
//     try {
//       await userService.deactivateUser(req.user.id);
//       res.json({ message: "User deactivated successfully" });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   reactivateUser: async (req, res) => {
//     try {
//       await userService.reactivateUser(req.user.id);
//       res.json({ message: "User reactivated successfully" });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   deleteAccount: async (req, res) => {
//     try {
//       await userService.deleteAccount(req.user.id);
//       res.json({ message: "Account deleted successfully" });
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
//   getUserNotifications: async (req, res) => {
//     try {
//       const notifications = await userService.getUserNotifications(req.user.id);
//       res.json(notifications);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   },
// });

const db = require("../models/index");
module.exports = Object.freeze({
  getAllUsers: async (req, res) => {
    try {
      const users = await db.user.findAll();
      return users;
    } catch (error) {
      throw new Error(error.message);
    }
  },
  getUserById: async (req, res) => {
    try {
      const user = await userService.getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  createUser: async (req, res) => {
    try {
      const newUser = await userService.createUser(req.body);
      res.status(201).json(newUser);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  updateUser: async (req, res) => {
    try {
      const updatedUser = await userService.updateUser(req.params.id, req.body);
      res.json(updatedUser);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  deleteUser: async (req, res) => {
    try {
      const deletedUser = await userService.deleteUser(req.params.id);
      res.json(deletedUser);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  registerUser: async (req, res) => {
    try {
      const registeredUser = await userService.registerUser(req.body);
      res.status(201).json(registeredUser);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  loginUser: async (req, res) => {
    try {
      const token = await userService.loginUser(req.body);
      res.json({ token });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  logoutUser: async (req, res) => {
    try {
      await userService.logoutUser(req.user.id);
      res.json({ message: "Logged out successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getUserProfile: async (req, res) => {
    try {
      const profile = await userService.getUserProfile(req.user.id);
      res.json(profile);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  updateUserProfile: async (req, res) => {
    try {
      const updatedProfile = await userService.updateUserProfile(
        req.user.id,
        req.body,
      );
      res.json(updatedProfile);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  changePassword: async (req, res) => {
    try {
      await userService.changePassword(req.user.id, req.body);
      res.json({ message: "Password changed successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  forgotPassword: async (req, res) => {
    try {
      await userService.forgotPassword(req.body.email);
      res.json({ message: "Password reset email sent successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  resetPassword: async (req, res) => {
    try {
      await userService.resetPassword(req.body.token, req.body.newPassword);
      res.json({ message: "Password reset successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getCurrentUser: async (req, res) => {
    try {
      const currentUser = await userService.getCurrentUser(req.user.id);
      res.json(currentUser);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  searchUsers: async (req, res) => {
    try {
      const users = await userService.searchUsers(req.query.q);
      res.json(users);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  uploadAvatar: async (req, res) => {
    try {
      const avatarUrl = await userService.uploadAvatar(req.user.id, req.file);
      res.json({ avatarUrl });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getAvatar: async (req, res) => {
    try {
      const avatar = await userService.getAvatar(req.params.id);
      if (!avatar) {
        return res.status(404).json({ message: "Avatar not found" });
      }
      res.json(avatar);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  deleteAvatar: async (req, res) => {
    try {
      await userService.deleteAvatar(req.params.id);
      res.json({ message: "Avatar deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getUserStats: async (req, res) => {
    try {
      const stats = await userService.getUserStats(req.user.id);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getRecentActivities: async (req, res) => {
    try {
      const activities = await userService.getRecentActivities(req.user.id);
      res.json(activities);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  deactivateUser: async (req, res) => {
    try {
      await userService.deactivateUser(req.user.id);
      res.json({ message: "User deactivated successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  reactivateUser: async (req, res) => {
    try {
      await userService.reactivateUser(req.user.id);
      res.json({ message: "User reactivated successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  deleteAccount: async (req, res) => {
    try {
      await userService.deleteAccount(req.user.id);
      res.json({ message: "Account deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getUserNotifications: async (req, res) => {
    try {
      const notifications = await userService.getUserNotifications(req.user.id);
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  markNotificationsAsRead: async (req, res) => {
    try {
      await userService.markNotificationsAsRead(req.user.id);
      res.json({ message: "Notifications marked as read" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  deleteNotification: async (req, res) => {
    try {
      await userService.deleteNotification(req.params.id);
      res.json({ message: "Notification deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getUserSessions: async (req, res) => {
    try {
      const sessions = await userService.getUserSessions(req.user.id);
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  logoutUserFromSession: async (req, res) => {
    try {
      await userService.logoutUserFromSession(req.body.sessionId);
      res.json({ message: "Logged out from session successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  deleteUserSession: async (req, res) => {
    try {
      await userService.deleteUserSession(req.params.id);
      res.json({ message: "Session deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getUserPermissions: async (req, res) => {
    try {
      const permissions = await userService.getUserPermissions(req.user.id);
      res.json(permissions);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  grantUserPermission: async (req, res) => {
    try {
      await userService.grantUserPermission(
        req.body.userId,
        req.body.permission,
      );
      res.json({ message: "Permission granted successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  revokeUserPermission: async (req, res) => {
    try {
      await userService.revokeUserPermission(
        req.body.userId,
        req.body.permission,
      );
      res.json({ message: "Permission revoked successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getUserRoles: async (req, res) => {
    try {
      const roles = await userService.getUserRoles(req.user.id);
      res.json(roles);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  assignUserRole: async (req, res) => {
    try {
      await userService.assignUserRole(req.body.userId, req.body.role);
      res.json({ message: "Role assigned successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  removeUserRole: async (req, res) => {
    try {
      await userService.removeUserRole(req.body.userId, req.body.role);
      res.json({ message: "Role removed successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getUserActivityLogs: async (req, res) => {
    try {
      const logs = await userService.getUserActivityLogs(req.user.id);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
});
