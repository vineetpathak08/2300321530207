import { Depot, VehicleTask } from "../types";

export function optimizeAssignments(
  depots: Depot[],
  tasks: VehicleTask[]
) {
  const assignments = depots.map((depot) => ({
    depotId: depot.ID,
    remainingHours: depot.MechanicHours,
    tasks: [] as VehicleTask[],
  }));

  const sortedTasks = [...tasks].sort(
    (a, b) =>
      b.Impact / b.Duration -
      a.Impact / a.Duration
  );

  for (const task of sortedTasks) {
    const depot = assignments.find(
      (d) => d.remainingHours >= task.Duration
    );

    if (depot) {
      depot.tasks.push(task);
      depot.remainingHours -= task.Duration;
    }
  }

  return assignments;
}