import { Skeleton } from "@/components/ui/skeleton";

export function ChatSkeleton() {
    return (
        <div className="space-y-4 p-4">
            <div className="flex justify-start">
                <Skeleton className="h-16 w-48 rounded-2xl" />
            </div>
            <div className="flex justify-end">
                <Skeleton className="h-14 w-56 rounded-2xl" />
            </div>
            <div className="flex justify-start">
                <Skeleton className="h-12 w-40 rounded-2xl" />
            </div>
            <div className="flex justify-end">
                <Skeleton className="h-20 w-64 rounded-2xl" />
            </div>
        </div>
    );
}
