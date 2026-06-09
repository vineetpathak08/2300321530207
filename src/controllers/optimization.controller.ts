import { Request, Response } from "express";
import {
  fetchDepots,
  fetchVehicles,
} from "../services/api.service";
import {
  optimizeAssignments,
} from "../services/optimization.service";

export async function optimize(
  req: Request,
  res: Response
) {
  try {
    const token =
      req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const [depots, vehicles] =
      await Promise.all([
        fetchDepots(token),
        fetchVehicles(token),
      ]);

    const assignments =
      optimizeAssignments(
        depots,
        vehicles
      );

    const totalImpact = assignments.reduce(
      (sum, depot) =>
        sum +
        depot.tasks.reduce(
          (taskSum, task) =>
            taskSum + task.Impact,
          0
        ),
      0
    );

    const assignedTasks = assignments.reduce(
      (sum, depot) =>
        sum + depot.tasks.length,
      0
    );

    const totalCapacity = depots.reduce(
      (sum, depot) =>
        sum + depot.MechanicHours,
      0
    );

    const usedCapacity = assignments.reduce(
      (sum, depot) =>
        sum +
        depot.tasks.reduce(
          (taskSum, task) =>
            taskSum + task.Duration,
          0
        ),
      0
    );

    const utilizationPercentage =
      totalCapacity === 0
        ? 0
        : Number(
            (
              (usedCapacity / totalCapacity) *
              100
            ).toFixed(2)
          );

    return res.status(200).json({
      success: true,

      summary: {
        totalImpact,
        assignedTasks,
        totalCapacity,
        usedCapacity,
        utilizationPercentage,
      },

      assignments,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Optimization failed",
    });
  }
}