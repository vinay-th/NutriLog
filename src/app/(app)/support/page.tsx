import { EmptyState } from '@/components/ui/EmptyState';

export default function SupportPage() {
  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto h-[80vh]">
      <EmptyState 
        title="Help & Support"
        description="Need help with Gemini prompts, macros, or calendar sync? FAQs and support pathways go here."
      />
    </div>
  );
}
