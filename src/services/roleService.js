export const USER_ROLES = {
  ADMIN: "admin",
  STUDENT: "student",
  DRIVER: "driver",
  PARENT: "parent",
};

export function getDashboardRoute(role) {
  switch (role) {
    case USER_ROLES.ADMIN:
      return "/admin";

    case USER_ROLES.STUDENT:
      return "/student";

    case USER_ROLES.DRIVER:
      return "/driver";

    case USER_ROLES.PARENT:
      return "/parent";

    default:
      return "/login";
  }
}

export const isAdmin = (role) => role === USER_ROLES.ADMIN;

export const isStudent = (role) => role === USER_ROLES.STUDENT;

export const isDriver = (role) => role === USER_ROLES.DRIVER;

export const isParent = (role) => role === USER_ROLES.PARENT;