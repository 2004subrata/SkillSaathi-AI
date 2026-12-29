/**
 * Phase 3 auth stub.
 * No real authentication is implemented yet (that arrives in a later phase).
 * `user` is null and `logout` is a no-op; this keeps the role-aware Navbar and
 * Sidebar safe to render across the preview build.
 */
export const useAuth = () => ({
  user: null,
  status: 'idle',
  role: null,
  logout: () => {},
});
