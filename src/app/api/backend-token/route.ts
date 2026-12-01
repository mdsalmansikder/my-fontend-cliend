import crypto from "node:crypto";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";

export async function POST() {
  try {
    const reqHeaders = await headers();
    const session = await getAuth().api.getSession({
      headers: reqHeaders,
    });

    if (!session?.user?.id || !session?.user?.email) {
      return NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 }
      );
    }

    const secret = process.env.BETTER_AUTH_SECRET;
    const apiBaseUrl = (
      process.env.API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      (process.env.NODE_ENV === "development"
        ? "http://localhost:5000"
        : "https://my-backend-server-lilac.vercel.app")
    ).replace(/\/+$/, "");

    if (!secret) {
      return NextResponse.json(
        { success: false, message: "Server auth configuration missing" },
        { status: 500 }
      );
    }

    const rawPhoto = session.user.image?.trim();
    let validPhotoURL: string | undefined;
    if (rawPhoto) {
      try {
        const parsedPhoto = new URL(rawPhoto);
        if (parsedPhoto.protocol === "http:" || parsedPhoto.protocol === "https:") {
          validPhotoURL = rawPhoto;
        }
      } catch {
        validPhotoURL = undefined;
      }
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const email = session.user.email.toLowerCase();
    const payload = `${session.user.id}:${email}:${timestamp}`;
    const signature = crypto
      .createHmac("sha256", secret)
      .update(payload)
      .digest("hex");

    const response = await fetch(`${apiBaseUrl}/api/auth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-signature": signature,
      },
      body: JSON.stringify({
        authUserId: session.user.id,
        email,
        name: session.user.name || email.split("@")[0],
        photoURL: validPhotoURL,
        timestamp,
      }),
      cache: "no-store",
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || !data?.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            data?.message || "Failed to exchange session for backend token",
        },
        { status: response.status || 502 }
      );
    }

    return NextResponse.json({
      success: true,
      data: data.data,
    });
  } catch (error) {
    console.error("Backend token bridge error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to reach authentication backend" },
      { status: 502 }
    );
  }
}
