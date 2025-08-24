import { clerkClient} from "@clerk/express";

// Secure middleware to check user plan and free usage
export const auth = async (req, res, next) => {
 try {
    const { userId, has } = req.auth();

    const hasPremiumPlan = await has({ plan: 'premium' });

    const user = await clerkClient.users.getUser(userId);
    
    if (!hasPremiumPlan && user.privateMetadata.free_usage) {
      req.free_usage = user.privateMetadata.free_usage;
    } else {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          ...user.privateMetadata,
          free_usage: 0,
        },
      });
      req.free_usage = 0;
    }

    req.plan = hasPremiumPlan ? 'premium' : 'free';
    next();
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    res.json({ success: false, message: error.message });
  }
}
