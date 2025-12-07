/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import { GoApiResponse } from "@/types/data.type";
import { revalidatePath } from "next/cache";

// Type ของ Standard Action Response
export type ActionResponse<T = any> = {
  data?: T;
  status: number;
  message: string;
  prediction?: number | null;
};

// --- GET DATA (Connect to Go Backend) ---
export async function getHeatData(): Promise<ActionResponse> {
  try {
    // 1. ยิงไปหา Go Backend
    // cache: 'no-store' สำคัญมาก เพื่อไม่ให้ Next.js cache ข้อมูลเก่าไว้
    const res = await fetch("http://localhost:8080/api/heat-data", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Backend responded with status ${res.status}`);
    }

    const json: GoApiResponse = await res.json();
    const backendData = json.data;

    // 3. ส่งข้อมูล + ค่า Prediction กลับไป
    return {
      data: backendData.data,
      prediction: backendData.prediction,
      status: 200,
      message: "Success",
    };
  } catch (error) {
    console.error("Server Action Error:", error);
    return {
      status: 500,
      message: "Failed to connect to backend service",
    };
  }
}

// --- POST DATA (Connect to Go Backend) ---
export async function saveHeatData(payload: {
  temp: number;
  time: string;
}): Promise<ActionResponse> {
  try {
    const payloadToSend = {
      temp: payload.temp,
      time: payload.time.toString(),
    };

    // 2. ยิง POST ไปหา Go Backend
    const res = await fetch("http://localhost:8080/api/heat-data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payloadToSend),
    });

    if (!res.ok) {
      const errorJson = await res.json();
      return {
        status: res.status,
        message: errorJson.message || "Backend rejected the data",
      };
    }

    const json = await res.json();
    revalidatePath("/");

    return {
      data: json.data,
      status: 201,
      message: "Data saved successfully",
    };
  } catch (error) {
    console.error("Save Error:", error);
    return {
      status: 500,
      message: "Internal Server Error",
    };
  }
}
