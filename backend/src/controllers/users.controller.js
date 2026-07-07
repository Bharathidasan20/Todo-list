const userService = require("../services/users.service");

// router.get("/", userService.getAllUsers);
// router.get("/:id", userService.getUserById);
// router.post("/", userService.createUser);
// router.put("/:id", userService.updateUser);
// router.delete("/:id", userService.deleteUser);
// router.post("/register", userService.registerUser);
// router.post("/login", userService.loginUser);
// router.post("/logout", userService.logoutUser);
// router.get("/profile", userService.getUserProfile);
// router.put("/profile", userService.updateUserProfile);
// router.post("/change-password", userService.changePassword);
// router.post("/forgot-password", userService.forgotPassword);
// router.post("/reset-password", userService.resetPassword);
// router.get("/me", userService.getCurrentUser);
// router.get("/search", userService.searchUsers);
// router.post("/upload-avatar", userService.uploadAvatar);
// router.get("/avatar/:id", userService.getAvatar);
// router.delete("/avatar/:id", userService.deleteAvatar);
// router.get("/stats", userService.getUserStats);
// router.get("/recent-activities", userService.getRecentActivities);
// router.post("/deactivate", userService.deactivateUser);
// router.post("/reactivate", userService.reactivateUser);
// router.delete("/delete-account", userService.deleteAccount);
// router.get("/notifications", userService.getUserNotifications);
// router.post("/notifications/mark-read", userService.markNotificationsAsRead);
// router.delete("/notifications/:id", userService.deleteNotification);
// router.get("/sessions", userService.getUserSessions);
// router.post("/sessions/logout", userService.logoutUserFromSession);
// router.delete("/sessions/:id", userService.deleteUserSession);
// router.get("/permissions", userService.getUserPermissions);
// router.post("/permissions/grant", userService.grantUserPermission);
// router.post("/permissions/revoke", userService.revokeUserPermission);
// router.get("/roles", userService.getUserRoles);
// router.post("/roles/assign", userService.assignUserRole);
// router.post("/roles/remove", userService.removeUserRole);
// router.get("/activity-logs", userService.getUserActivityLogs);
// router.get("/export", userService.exportUserData);
// router.post("/import", userService.importUserData);
// router.get("/analytics", userService.getUserAnalytics);
// router.get("/reports", userService.getUserReports);
// router.post("/reports/generate", userService.generateUserReport);
// router.get("/settings", userService.getUserSettings);
// router.post("/settings/update", userService.updateUserSettings);

const { response, success, error } = require("../utils/responseMessage");

module.exports = Object.freeze({
  getAllUsers: async (req, res) => {
    try {
      const users = await userService.getAllUsers();
      res
        .status(200)
        .json(success("Users retrieved successfully", users));
    } catch (error) {
      res.status(500).json(error("Failed to retrieve users", error.message));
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
      res.json({ avatarUrl: avatar });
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
});
