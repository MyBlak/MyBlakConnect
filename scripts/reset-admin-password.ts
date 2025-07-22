import { db } from "../server/db";
import { users } from "../shared/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

async function resetAdminPassword() {
  try {
    const email = "blakwears23@gmail.com";
    const newPassword = "MyBlakAdmin2025";
    
    // Hash the password
    const hashedPassword = await bcrypt.hash(newPassword, 12);
    
    // Update the password
    const result = await db
      .update(users)
      .set({ 
        password: hashedPassword,
        updatedAt: new Date()
      })
      .where(eq(users.email, email));
    
    console.log(`Password reset successfully for ${email}`);
    console.log(`New password: ${newPassword}`);
    console.log("You can now log in to the admin panel with these credentials.");
    
    process.exit(0);
  } catch (error) {
    console.error("Error resetting password:", error);
    process.exit(1);
  }
}

resetAdminPassword();