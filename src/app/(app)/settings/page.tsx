import { EmptyState } from '@/components/ui/EmptyState';

export default function SettingsPage() {
  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto h-[80vh]">
      <EmptyState 
        title="Settings & Profile"
        description="Your NutriLog preferences go here. You'll be able to adjust goals and manage your Premium subscription."
      />
    </div>
  );
}
