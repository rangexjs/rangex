import type { SourceType } from "@rangex/editor";

export type SourceTab = "upload" | "link";

export interface SourcePickerProps {
  supportedSourceTypes: SourceType[];
  visible: boolean;
  errorMessage: string | null;
  onSubmitFile: (file: File) => void;
  onSubmitUrl: (url: string) => void;
}
