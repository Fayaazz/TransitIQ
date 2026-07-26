const STORAGE_KEY = "assignments";

/* ================= GET ALL ================= */

export function getAssignments() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

/* ================= SAVE ================= */

export function saveAssignment(assignment) {
  const assignments = getAssignments();

  const existingIndex = assignments.findIndex(
    (item) => item.routeId === assignment.routeId
  );

  if (existingIndex >= 0) {
    assignments[existingIndex] = assignment;
  } else {
    assignments.push(assignment);
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(assignments)
  );

  return assignments;
}

/* ================= DELETE ================= */

export function deleteAssignment(routeId) {
  const updated = getAssignments().filter(
    (item) => item.routeId !== routeId
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );

  return updated;
}

/* ================= DRIVER ================= */

export function getAssignmentByDriver(driverId) {
  return getAssignments().find(
    (item) => item.driverId === driverId
  );
}

/* ================= ROUTE ================= */

export function getAssignmentByRoute(routeId) {
  return getAssignments().find(
    (item) => item.routeId === routeId
  );
}

/* ================= BUS ================= */

export function getAssignmentByBus(busNo) {
  return getAssignments().find(
    (item) => item.busNo === busNo
  );
}