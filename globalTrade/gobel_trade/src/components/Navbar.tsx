import { Link, useLocation } from "react-router-dom";
import { CalendarDays, LayoutGrid, QrCode, ArrowRight, CircleHelp, BellRing } from "lucide-react";
import { useEventAnnouncements } from "@/hooks/useApi";
import { getActiveAuthRole, getActiveAuthSession } from "@/lib/auth";
import { getUnreadNotificationCount } from "@/lib/notificationState";

const Navbar = () => {
  const location = useLocation();
  const activeRole = getActiveAuthRole();
  const activeSession = getActiveAuthSession();
  const canViewNotifications = activeRole === "organizer" || activeRole === "exhibitor";
  const shouldShowNotificationBadge = activeRole === "exhibitor";
  const { data: eventAnnouncementsResponse } = useEventAnnouncements(undefined, { enabled: canViewNotifications });
  const eventAnnouncements = eventAnnouncementsResponse?.results || (eventAnnouncementsResponse as any)?.data || [];
  const notificationCount =
    shouldShowNotificationBadge && activeRole && activeSession
      ? getUnreadNotificationCount(activeRole, (activeSession as any).user?.id, eventAnnouncements)
      : 0;
  const notificationHref = "/notifications";

  const isActive = (path: string) =>
    path === "/"
      ? location.pathname === "/" || location.pathname === "/events"
      : location.pathname === path;

  const linkClass = (path: string) =>
    `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${isActive(path)
      ? "bg-secondary text-secondary-foreground shadow-minimal"
      : "text-muted-foreground hover:bg-accent hover:text-foreground"
    }`;

  return (
    <header className="sticky top-0 z-50 px-4 py-4 sm:px-6">
      <div className="container glass-panel flex h-auto flex-col gap-4 rounded-[28px] px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary shadow-minimal">
            <CalendarDays className="h-5 w-5 text-secondary-foreground" />
          </div>
          <div>
            <span className="font-display text-lg font-semibold tracking-tight">GlobalTrade</span>
            <p className="text-xs text-muted-foreground">Browse events and passes</p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-2">
          <Link to="/" className={linkClass("/")}>
            <LayoutGrid className="h-4 w-4" />
            Events
          </Link>
          <Link to="/visitor" className={linkClass("/visitor")}>
            <QrCode className="h-4 w-4" />
            Get Pass
          </Link>
          <Link to="/help" className={linkClass("/help")}>
            <CircleHelp className="h-4 w-4" />
            Help
          </Link>
          {canViewNotifications && (
            <Link
              to={notificationHref}
              aria-label={`Notifications${notificationCount > 0 ? ` (${notificationCount})` : ""}`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-slate-700 transition hover:bg-accent hover:text-foreground"
            >
              <BellRing className="h-4 w-4" />
              {shouldShowNotificationBadge && notificationCount > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1.5 text-[10px] font-bold text-white">
                  {notificationCount > 9 ? "9+" : notificationCount}
                </span>
              )}
            </Link>
          )}
          <Link
            to="/organizer"
            className="button-primary ml-0 sm:ml-2"
          >
            Sign In
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
