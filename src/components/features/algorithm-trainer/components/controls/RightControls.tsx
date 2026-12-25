import { HelpModal } from "@/components/layouts/help/HelpModal";
import { ThemeSelectorDropdown } from "@/components/theme/ThemeSelectorDropdown";

export function RightControls() {
  return (
    <div className="flex items-center gap-2">
      <HelpModal />
      <ThemeSelectorDropdown />
    </div>
  );
}
