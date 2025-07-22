import { db } from "../server/db";
import { ADMIN_ROLES } from "../server/adminPermissions";
import { sql } from "drizzle-orm";

async function setupAdminRoles() {
  try {
    console.log("Setting up admin roles...");
    
    // Find the super admin user
    const superAdminEmail = "blakwears23@gmail.com";
    const result = await db.execute(sql`
      SELECT id FROM users WHERE email = ${superAdminEmail}
    `);
    
    if (!result || !result.rows || result.rows.length === 0) {
      console.error("Super admin user not found!");
      return;
    }
    
    const userId = result.rows[0].id;
    console.log("Found super admin user:", userId);
    
    // Check if admin role already exists
    const existingRoleResult = await db.execute(sql`
      SELECT * FROM admin_roles WHERE user_id = ${userId}
    `);
    
    if (existingRoleResult.rows.length > 0) {
      console.log("Admin role already exists, updating...");
      await db.execute(sql`
        UPDATE admin_roles 
        SET admin_type = ${ADMIN_ROLES.SUPER_ADMIN}, 
            is_active = true,
            updated_at = NOW()
        WHERE user_id = ${userId}
      `);
    } else {
      console.log("Creating admin role...");
      await db.execute(sql`
        INSERT INTO admin_roles (user_id, admin_type, assigned_regions, is_active)
        VALUES (${userId}, ${ADMIN_ROLES.SUPER_ADMIN}, ARRAY[]::text[], true)
      `);
    }
    
    console.log("Admin role setup complete!");
    process.exit(0);
  } catch (error) {
    console.error("Error setting up admin roles:", error);
    process.exit(1);
  }
}

setupAdminRoles();