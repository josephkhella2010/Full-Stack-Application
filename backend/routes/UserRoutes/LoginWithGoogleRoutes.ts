import { Router, Request, Response } from "express";
import { z } from "zod";
import { adminAuth } from "../../config/firebaseAdmin.js";
import { User } from "../../models/UserSchema.js";

const router = Router();

// Zod validation
const loginWithGoogleSchema = z.object({
  idToken: z.string().trim().min(1, "Google ID token is required")
});

router.post("/google", async (req: Request, res: Response) => {
  try {
    // 1. Validate request body
    const validation = loginWithGoogleSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid Google login data",
        errors: validation.error.issues
      });
    }

    const { idToken } = validation.data;

    // 2. Verify Firebase ID token
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    const firebaseUid = decodedToken.uid;
    const email = decodedToken.email;
    const displayName = decodedToken.name || "";

    // 3. Check verified email
    if (!email || !decodedToken.email_verified) {
      return res.status(401).json({
        success: false,
        message: "A verified Google email is required"
      });
    }

    // 4. Check if user already exists
    let user = await User.findOne({
      where: { firebaseUid }
    });

    // 5. Create a new PostgreSQL user if necessary
    if (!user) {
      const nameParts = displayName.trim().split(/\s+/).filter(Boolean);

      const firstname = nameParts[0] || email.split("@")[0];
      const lastname = nameParts.slice(1).join(" ") || "User";

      // Generate username from email
      const baseUsername =
        email
          .split("@")[0]
          .replace(/[^a-zA-Z0-9_]/g, "")
          .toLowerCase() || "user";

      let username = baseUsername;
      let counter = 1;

      // Ensure username is unique
      while (
        await User.findOne({
          where: { username }
        })
      ) {
        username = `${baseUsername}${counter}`;
        counter++;
      }

      // Check whether email belongs to another account
      const existingEmail = await User.findOne({
        where: { email }
      });

      if (existingEmail) {
        return res.status(409).json({
          success: false,
          message:
            "An account with this email already exists. Please use your existing login method."
        });
      }

      user = await User.create({
        firstname,
        lastname,
        username,
        email,
        firebaseUid
      });
    }

    // 6. Return user and Firebase token
    return res.status(200).json({
      success: true,
      message: "Login with Google successful",
      token: idToken,
      user
    });
  } catch (error) {
    console.error("Login with Google error:", error);

    return res.status(401).json({
      success: false,
      message: "Google authentication failed"
    });
  }
});

export default router;
