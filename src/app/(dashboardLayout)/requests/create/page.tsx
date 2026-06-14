"use client";

import { PageHeader } from "@/components/shared/page-header";
import { CreateRequestForm } from "../components/CreateRequestForm";

export default function CreateRequestPage() {
    return (
        <div className="space-y-6 p-4 md:p-6">
            <PageHeader
                title="Create Emergency Request"
                description="Report a blood, accident, or help emergency. Our matching engine will alert nearby donors."
            />
            <CreateRequestForm />
        </div>
    );
}
