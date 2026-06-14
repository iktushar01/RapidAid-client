import { PageHeader } from "@/components/shared/page-header";
import { NotificationsPanel } from "@/components/notifications/NotificationsPanel";

export default function NotificationsPage() {
    return (
        <div className="space-y-6 p-4 md:p-6">
            <PageHeader
                title="Notifications"
                description="Alerts for matches, responses, and system updates — synced every 30 seconds."
            />
            <NotificationsPanel />
        </div>
    );
}
