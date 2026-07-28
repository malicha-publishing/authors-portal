export type Role = 
  | 'author' 
  | 'editor' 
  | 'cover_designer' 
  | 'marketing' 
  | 'finance' 
  | 'admin' 
  | 'super_admin';

export type Permission = 
  | 'manuscripts:create'
  | 'manuscripts:read:own'
  | 'manuscripts:read:assigned'
  | 'manuscripts:read:all'
  | 'manuscripts:update:own'
  | 'manuscripts:update:assigned'
  | 'manuscripts:update:all'
  | 'manuscripts:delete:own'
  | 'manuscripts:delete:all'
  | 'projects:read:own'
  | 'projects:read:team'
  | 'projects:read:assigned'
  | 'projects:read:all'
  | 'projects:update:own'
  | 'projects:update:team'
  | 'projects:update:assigned'
  | 'projects:update:all'
  | 'projects:delete:all'
  | 'payments:create'
  | 'payments:read:own'
  | 'payments:read:all'
  | 'payments:manage:all'
  | 'documents:read:own'
  | 'documents:read:assigned'
  | 'documents:read:all'
  | 'documents:upload:own'
  | 'documents:upload:assigned'
  | 'documents:sign:own'
  | 'messages:create'
  | 'messages:read:own'
  | 'messages:read:assigned'
  | 'messages:read:all'
  | 'notifications:read:own'
  | 'notifications:send:all'
  | 'launchpad:read:own'
  | 'launchpad:manage:assigned'
  | 'launchpad:manage:all'
  | 'analytics:read:own'
  | 'analytics:read:assigned'
  | 'analytics:read:all'
  | 'users:read:all'
  | 'users:update:all'
  | 'users:delete:all'
  | 'settings:read:all'
  | 'settings:update:all'
  | 'audit_logs:read:all'
  | 'packages:read:all'
  | 'packages:manage:all'
  | 'reports:read:financial'
  | 'reports:read:all';

const rolePermissions: Record<Role, Permission[]> = {
  author: [
    'manuscripts:create',
    'manuscripts:read:own',
    'manuscripts:update:own',
    'manuscripts:delete:own',
    'projects:read:own',
    'projects:read:team',
    'payments:create',
    'payments:read:own',
    'documents:read:own',
    'documents:upload:own',
    'documents:sign:own',
    'messages:create',
    'messages:read:own',
    'notifications:read:own',
    'launchpad:read:own',
    'analytics:read:own',
  ],
  editor: [
    'manuscripts:create',
    'manuscripts:read:own',
    'manuscripts:read:assigned',
    'manuscripts:update:own',
    'manuscripts:update:assigned',
    'projects:read:own',
    'projects:read:team',
    'projects:read:assigned',
    'projects:update:assigned',
    'payments:create',
    'payments:read:own',
    'documents:read:own',
    'documents:read:assigned',
    'documents:upload:assigned',
    'documents:sign:own',
    'messages:create',
    'messages:read:own',
    'messages:read:assigned',
    'notifications:read:own',
    'launchpad:read:own',
    'analytics:read:assigned',
  ],
  cover_designer: [
    'manuscripts:create',
    'manuscripts:read:own',
    'manuscripts:read:assigned',
    'projects:read:own',
    'projects:read:assigned',
    'documents:read:own',
    'documents:read:assigned',
    'documents:upload:assigned',
    'messages:create',
    'messages:read:own',
    'messages:read:assigned',
    'notifications:read:own',
    'launchpad:read:own',
  ],
  marketing: [
    'manuscripts:create',
    'manuscripts:read:own',
    'manuscripts:read:assigned',
    'projects:read:own',
    'projects:read:assigned',
    'documents:read:own',
    'documents:read:assigned',
    'messages:create',
    'messages:read:own',
    'messages:read:assigned',
    'notifications:read:own',
    'launchpad:read:own',
    'launchpad:manage:assigned',
    'analytics:read:assigned',
  ],
  finance: [
    'manuscripts:create',
    'manuscripts:read:own',
    'payments:read:all',
    'payments:manage:all',
    'documents:read:all',
    'messages:create',
    'messages:read:own',
    'notifications:read:own',
    'analytics:read:all',
    'reports:read:financial',
    'packages:read:all',
  ],
  admin: [
    'manuscripts:create',
    'manuscripts:read:own',
    'manuscripts:read:assigned',
    'manuscripts:read:all',
    'manuscripts:update:own',
    'manuscripts:update:assigned',
    'manuscripts:update:all',
    'manuscripts:delete:own',
    'manuscripts:delete:all',
    'projects:read:own',
    'projects:read:team',
    'projects:read:assigned',
    'projects:read:all',
    'projects:update:own',
    'projects:update:team',
    'projects:update:assigned',
    'projects:update:all',
    'projects:delete:all',
    'payments:create',
    'payments:read:own',
    'payments:read:all',
    'payments:manage:all',
    'documents:read:own',
    'documents:read:assigned',
    'documents:read:all',
    'documents:upload:own',
    'documents:upload:assigned',
    'documents:sign:own',
    'messages:create',
    'messages:read:own',
    'messages:read:assigned',
    'messages:read:all',
    'notifications:read:own',
    'notifications:send:all',
    'launchpad:read:own',
    'launchpad:manage:assigned',
    'launchpad:manage:all',
    'analytics:read:own',
    'analytics:read:assigned',
    'analytics:read:all',
    'users:read:all',
    'users:update:all',
    'users:delete:all',
    'settings:read:all',
    'settings:update:all',
    'audit_logs:read:all',
    'packages:read:all',
    'packages:manage:all',
    'reports:read:financial',
    'reports:read:all',
  ],
  super_admin: [
    'manuscripts:create',
    'manuscripts:read:own',
    'manuscripts:read:assigned',
    'manuscripts:read:all',
    'manuscripts:update:own',
    'manuscripts:update:assigned',
    'manuscripts:update:all',
    'manuscripts:delete:own',
    'manuscripts:delete:all',
    'projects:read:own',
    'projects:read:team',
    'projects:read:assigned',
    'projects:read:all',
    'projects:update:own',
    'projects:update:team',
    'projects:update:assigned',
    'projects:update:all',
    'projects:delete:all',
    'payments:create',
    'payments:read:own',
    'payments:read:all',
    'payments:manage:all',
    'documents:read:own',
    'documents:read:assigned',
    'documents:read:all',
    'documents:upload:own',
    'documents:upload:assigned',
    'documents:sign:own',
    'messages:create',
    'messages:read:own',
    'messages:read:assigned',
    'messages:read:all',
    'notifications:read:own',
    'notifications:send:all',
    'launchpad:read:own',
    'launchpad:manage:assigned',
    'launchpad:manage:all',
    'analytics:read:own',
    'analytics:read:assigned',
    'analytics:read:all',
    'users:read:all',
    'users:update:all',
    'users:delete:all',
    'settings:read:all',
    'settings:update:all',
    'audit_logs:read:all',
    'packages:read:all',
    'packages:manage:all',
    'reports:read:financial',
    'reports:read:all',
  ],
};

export function getPermissionsForRole(role: Role): Permission[] {
  return rolePermissions[role] || [];
}

export function hasPermission(role: Role, permission: Permission): boolean {
  const permissions = getPermissionsForRole(role);
  return permissions.includes(permission);
}

export function hasAnyPermission(role: Role, permissions: Permission[]): boolean {
  return permissions.some(p => hasPermission(role, p));
}

export function hasAllPermissions(role: Role, permissions: Permission[]): boolean {
  return permissions.every(p => hasPermission(role, p));
}

export function getRoleFromMetadata(metadata: Record<string, unknown>): Role {
  return (metadata.role as Role) || 'author';
}

export function canAccessAdminPanel(role: Role): boolean {
  return ['admin', 'super_admin', 'editor', 'finance', 'marketing', 'cover_designer'].includes(role);
}

export function isSuperAdmin(role: Role): boolean {
  return role === 'super_admin';
}

export function isAdmin(role: Role): boolean {
  return ['admin', 'super_admin'].includes(role);
}

export function isStaff(role: Role): boolean {
  return ['editor', 'cover_designer', 'marketing', 'finance', 'admin', 'super_admin'].includes(role);
}

export function getRoleHierarchy(): Role[] {
  return ['author', 'cover_designer', 'marketing', 'editor', 'finance', 'admin', 'super_admin'];
}

export function canManageRole(managerRole: Role, targetRole: Role): boolean {
  const hierarchy = getRoleHierarchy();
  const managerIndex = hierarchy.indexOf(managerRole);
  const targetIndex = hierarchy.indexOf(targetRole);
  return managerIndex > targetIndex;
}

export const PERMISSIONS = {
  MANUSCRIPTS: {
    CREATE: 'manuscripts:create' as Permission,
    READ_OWN: 'manuscripts:read:own' as Permission,
    READ_ASSIGNED: 'manuscripts:read:assigned' as Permission,
    READ_ALL: 'manuscripts:read:all' as Permission,
    UPDATE_OWN: 'manuscripts:update:own' as Permission,
    UPDATE_ASSIGNED: 'manuscripts:update:assigned' as Permission,
    UPDATE_ALL: 'manuscripts:update:all' as Permission,
    DELETE_OWN: 'manuscripts:delete:own' as Permission,
    DELETE_ALL: 'manuscripts:delete:all' as Permission,
  },
  PROJECTS: {
    READ_OWN: 'projects:read:own' as Permission,
    READ_TEAM: 'projects:read:team' as Permission,
    READ_ASSIGNED: 'projects:read:assigned' as Permission,
    READ_ALL: 'projects:read:all' as Permission,
    UPDATE_OWN: 'projects:update:own' as Permission,
    UPDATE_TEAM: 'projects:update:team' as Permission,
    UPDATE_ASSIGNED: 'projects:update:assigned' as Permission,
    UPDATE_ALL: 'projects:update:all' as Permission,
    DELETE_ALL: 'projects:delete:all' as Permission,
  },
  PAYMENTS: {
    CREATE: 'payments:create' as Permission,
    READ_OWN: 'payments:read:own' as Permission,
    READ_ALL: 'payments:read:all' as Permission,
    MANAGE_ALL: 'payments:manage:all' as Permission,
  },
  DOCUMENTS: {
    READ_OWN: 'documents:read:own' as Permission,
    READ_ASSIGNED: 'documents:read:assigned' as Permission,
    READ_ALL: 'documents:read:all' as Permission,
    UPLOAD_OWN: 'documents:upload:own' as Permission,
    UPLOAD_ASSIGNED: 'documents:upload:assigned' as Permission,
    SIGN_OWN: 'documents:sign:own' as Permission,
  },
  MESSAGES: {
    CREATE: 'messages:create' as Permission,
    READ_OWN: 'messages:read:own' as Permission,
    READ_ASSIGNED: 'messages:read:assigned' as Permission,
    READ_ALL: 'messages:read:all' as Permission,
  },
  NOTIFICATIONS: {
    READ_OWN: 'notifications:read:own' as Permission,
    SEND_ALL: 'notifications:send:all' as Permission,
  },
  LAUNCHPAD: {
    READ_OWN: 'launchpad:read:own' as Permission,
    MANAGE_ASSIGNED: 'launchpad:manage:assigned' as Permission,
    MANAGE_ALL: 'launchpad:manage:all' as Permission,
  },
  ANALYTICS: {
    READ_OWN: 'analytics:read:own' as Permission,
    READ_ASSIGNED: 'analytics:read:assigned' as Permission,
    READ_ALL: 'analytics:read:all' as Permission,
  },
  USERS: {
    READ_ALL: 'users:read:all' as Permission,
    UPDATE_ALL: 'users:update:all' as Permission,
    DELETE_ALL: 'users:delete:all' as Permission,
  },
  SETTINGS: {
    READ_ALL: 'settings:read:all' as Permission,
    UPDATE_ALL: 'settings:update:all' as Permission,
  },
  AUDIT_LOGS: {
    READ_ALL: 'audit_logs:read:all' as Permission,
  },
  PACKAGES: {
    READ_ALL: 'packages:read:all' as Permission,
    MANAGE_ALL: 'packages:manage:all' as Permission,
  },
  REPORTS: {
    READ_FINANCIAL: 'reports:read:financial' as Permission,
    READ_ALL: 'reports:read:all' as Permission,
  },
} as const;