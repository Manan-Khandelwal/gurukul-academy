
import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth, getAdminDb } from "@/lib/firebaseAdmin";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let createdUid: string | null = null;
  let adminAuth: ReturnType<typeof getAdminAuth> | null = null;
  let adminDb: ReturnType<typeof getAdminDb> | null = null;

  try {
    adminAuth = getAdminAuth();
    adminDb = getAdminDb();
    const authorization = request.headers.get("authorization");
    const token = authorization?.startsWith("Bearer ")
      ? authorization.slice(7)
      : "";

    if (!token) {
      return NextResponse.json(
        { error: "Login required." },
        { status: 401 }
      );
    }

    console.log("TOKEN DIAGNOSTIC:", {
  hasAuthorization: Boolean(authorization),
  startsWithBearer: authorization?.startsWith("Bearer "),
  tokenType: typeof token,
  tokenLength: token.length,
  tokenParts: token.split(".").length,
});

    const decoded = await adminAuth.verifyIdToken(token);

    if (
      !process.env.GURUKUL_ADMIN_UID ||
      decoded.uid !== process.env.GURUKUL_ADMIN_UID
    )
    
    {
      return NextResponse.json(
        { error: "Only school admin can create accounts." },
        { status: 403 }
      );
    }

    const body = await request.json();

    const role = body.role;
    const name = String(body.name || "").trim();
    const loginId = String(body.loginId || "").trim();
    const password = String(body.password || "");
    const mobile = String(body.mobile || "").trim();

    if (!["parent", "teacher"].includes(role)) {
      return NextResponse.json(
        { error: "Invalid account role." },
        { status: 400 }
      );
    }

    if (!name || !loginId || password.length < 8) {
      return NextResponse.json(
        { error: "Name, Login ID and minimum 8-character password are required." },
        { status: 400 }
      );
    }

    let email = "";

    if (role === "parent") {
      if (!/^[6-9]\d{9}$/.test(loginId)) {
        return NextResponse.json(
          { error: "Enter a valid 10-digit Indian mobile number as Parent Login ID." },
          { status: 400 }
        );
      }

      email = `parent_${loginId}@gurukul-login.com`;
    } else {
      if (!/^[a-zA-Z0-9_-]{3,30}$/.test(loginId)) {
        return NextResponse.json(
          { error: "Teacher ID must contain 3-30 letters, numbers, _ or -." },
          { status: 400 }
        );
      }

      email = `teacher_${loginId.toLowerCase()}@gurukul-login.com`;
    }

    const user = await adminAuth.createUser({
      email,
      password,
      displayName: name,
    });

    createdUid = user.uid;

    const collectionName =
      role === "parent" ? "parents" : "teachers";

    await adminDb.collection(collectionName).doc(user.uid).set({
      uid: user.uid,
      role,
      name,
      loginId,
      mobile: mobile || (role === "parent" ? loginId : ""),
      active: true,
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: `${role} account created successfully.`,
    });
  } catch (error) {
    console.error(
  "Account creation error:",
  error instanceof Error ? error.message : error
);

    if (createdUid && adminAuth) {
  try {
    await adminAuth.deleteUser(createdUid);
  } catch (cleanupError) {
    console.error("Account cleanup error:", cleanupError);
  }
}

    return NextResponse.json(
      { error: "Account creation failed. Check the server logs." },
      { status: 500 }
    );
  }
}
