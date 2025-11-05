
// This is a placeholder for the permissions logic.
// In a real Firebase app, this would be handled by Firestore Security Rules.

export type Role = 'admin' | 'editor' | 'viewer';

export type Action =
  | 'posts:create'
  | 'posts:read'
  | 'posts:update'
  | 'posts:delete'
  | 'users:read'
  | 'users:update'
  | 'users:assignRole'
  | 'admin:all';

// This is a simplified client-side check.
// The true enforcement will be in Firestore Security Rules.
const permissions: Record<Role, Action[]> = {
  admin: [
    'posts:create',
    'posts:read',
    'posts:update',
    'posts:delete',
    'users:read',
    'users:update',
    'users:assignRole',
    'admin:all'
  ],
  editor: [
    'posts:create',
    'posts:read',
    'posts:update', // Simplified for now
    'posts:delete', // Simplified for now
  ],
  viewer: ['posts:read'],
};

interface CanChecker {
  do: (
    action: Action,
    context?: any
  ) => boolean;
}

export function can(role: Role): CanChecker {
  const rolePermissions = permissions[role] || [];
  return {
    do: (action, context) => {
      if(role === 'admin') return true;
      
      const hasPermission = rolePermissions.includes(action);

      if (!hasPermission) {
        return false;
      }
      
      // Ownership checks would be complex on the client and are best
      // enforced by Firestore security rules. For UI purposes, we might
      // do a simplified check if context is provided.
      if (action === 'posts:update' || action === 'posts:delete') {
          if (role === 'editor' && context?.post) {
              return context.post.authorId === context.userId;
          }
      }

      return true;
    },
  };
}
