const auth = {
  login: "/auth/login/",
  refresh: "/auth/refresh/",
  logout: "/auth/logout/",
  sessions: "/auth/sessions/",
  revokeSession: "/auth/sessions/:sessionId/",
  revokeUserSessions: "/auth/sessions/user/:userUUID/",
};

const user = {
  self: "/user/self/",
  list: "/user/list/",
  create: "/user/create/",
  update: "/user/:id/",
  updateSelf: "/user/self/",
  delete: "/user/:id/",
};

const role = {
  list: "/role/list/",
  create: "/role/create/",
  update: "/role/:id/",
  detail: "/role/:id/",
  delete: "/role/:id/",
  permissions: "/role/permissions/list/",
};

const endpoints = {
  auth,
  user,
  role,
};

export default endpoints;
