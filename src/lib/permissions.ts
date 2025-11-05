
import type { IPost } from './models/post.model';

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

type Ownership = 'any' | 'own';
type Permission = {
  actions: Action[];
  ownership?: {
    [resource: string]: Ownership;
  };
};

const permissions: Record<Role, Permission> = {
  admin: {
    actions: ['admin:all'],
    ownership: {
      posts: 'any',
      users: 'any',
    },
  },
  editor: {
    actions: ['posts:create', 'posts:read', 'posts:update', 'posts:delete'],
    ownership: {
      posts: 'own',
    },
  },
  viewer: {
    actions: ['posts:read'],
  },
};

interface CanChecker {
  do: (
    action: Action,
    context?: { post?: IPost, userId?: string }
  ) => boolean;
}

export function can(role: Role): CanChecker {
  const rolePermissions = permissions[role];
  if (!rolePermissions) {
    return { do: () => false };
  }

  return {
    do: (action, context) => {
      if (rolePermissions.actions.includes('admin:all')) {
        return true;
      }
      if (!rolePermissions.actions.includes(action)) {
        return false;
      }

      // Check ownership if required for the action
      const [resource, operation] = action.split(':');
      if (operation === 'update' || operation === 'delete') {
        const requiredOwnership = rolePermissions.ownership?.[resource];
        if (requiredOwnership === 'own') {
          if (!context || !context.post || !context.userId) {
            // Cannot determine ownership, so deny
            return false;
          }
          return context.post.author._id.toString() === context.userId;
        }
      }

      return true;
    },
  };
}
