import { storage } from "./storage";
import { hashPassword } from "./auth";

// Super Admin Setup
export async function createSuperAdmin() {
  const superAdminEmail = "blakwears23@gmail.com";
  const superAdminPassword = "BlakAdmin@8080#";

  try {
    // Check if super admin already exists
    const existingUser = await storage.getUserByEmail(superAdminEmail);
    
    if (existingUser) {
      console.log("Super admin already exists:", superAdminEmail);
      
      // Update existing user to super admin if not already
      if (existingUser.role !== 'super_admin') {
        await storage.updateUser(existingUser.id, {
          role: 'super_admin',
          tier: 'premium'
        });
        
        // Create or update admin role
        const existingAdminRole = await storage.getAdminRole(existingUser.id);
        if (existingAdminRole) {
          await storage.updateAdminRole(existingUser.id, {
            adminType: 'super_admin',
            isActive: true
          });
        } else {
          await storage.createAdminRole({
            userId: existingUser.id,
            adminType: 'super_admin'
          });
        }
        
        console.log("Updated existing user to super admin");
      }
      
      return existingUser;
    }

    // Create new super admin user
    const hashedPassword = await hashPassword(superAdminPassword);
    
    const superAdmin = await storage.createUser({
      email: superAdminEmail,
      firstName: "Super",
      lastName: "Admin",
      password: hashedPassword,
      role: 'super_admin',
      tier: 'premium',
      isEmailVerified: true,
      isActive: true
    });

    // Create admin role
    await storage.createAdminRole({
      userId: superAdmin.id,
      adminType: 'super_admin'
    });

    console.log("Created super admin user:", superAdminEmail);
    return superAdmin;
    
  } catch (error) {
    console.error("Error creating super admin:", error);
    throw error;
  }
}

// Initialize super admin on server start
export async function initializeSuperAdmin() {
  try {
    await createSuperAdmin();
  } catch (error) {
    console.error("Failed to initialize super admin:", error);
  }
}