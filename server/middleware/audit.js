const AuditLog = require("../models/AuditLog");

const logAction = (options = {}) => {
  const { action, targetUserField = "targetUser" } = options;

  return async (req, res, next) => {
    const originalJson = res.json.bind(res);

    res.json = async (body) => {
      try {
        if (req.user) {
          await AuditLog.create({
            actorId: req.user.id,
            action,
            targetUserId: req[targetUserField]?._id,
            metadata: {
              params: req.params,
              body: req.body,
              ip: req.ip,
              userAgent: req.headers["user-agent"],
              statusCode: res.statusCode,
            },
          });
        }
      } catch (err) {
        console.error("Audit log error:", err.message);
      }

      return originalJson(body);
    };

    next();
  };
};

module.exports = {logAction};