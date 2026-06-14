import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PageHeaderProps {
    title: string;
    description?: string;
    actionHref?: string;
    actionLabel?: string;
}

export function PageHeader({
    title,
    description,
    actionHref,
    actionLabel,
}: PageHeaderProps) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                    {title}
                </h1>
                {description ? (
                    <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                ) : null}
            </div>
            {actionHref && actionLabel ? (
                <Button asChild>
                    <Link href={actionHref}>{actionLabel}</Link>
                </Button>
            ) : null}
        </div>
    );
}
