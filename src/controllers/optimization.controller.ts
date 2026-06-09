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

    return res.json(assignments);
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}