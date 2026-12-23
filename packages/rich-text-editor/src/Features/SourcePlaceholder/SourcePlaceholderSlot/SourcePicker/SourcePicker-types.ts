import type { MediaType, SourceType } from "@rangex/editor";

export type SourceTab = "upload" | "link";

export interface SelectedFile {
  type: MediaType;
  file: File;
}

export interface SourcePickerProps {
  supportedSourceTypes: SourceType[];
  visible: boolean;
  errorMessage: string | null;
  onSubmitFile: (type: MediaType, file: File) => void;
  onSubmitUrl: (url: string) => void;
}
