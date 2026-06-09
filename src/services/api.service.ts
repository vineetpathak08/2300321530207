import { Depot, VehicleTask } from "../types";

const BASE_URL =
  "http://4.224.186.213/evaluation-service";
  
export async function fetchDepots(
  token: string
): Promise<Depot[]> {
  const response = await fetch(
    `${BASE_URL}/depots`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  return data.depots;
}

export async function fetchVehicles(
  token: string
): Promise<VehicleTask[]> {
  const response = await fetch(
    `${BASE_URL}/vehicles`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  return data.vehicles;
}