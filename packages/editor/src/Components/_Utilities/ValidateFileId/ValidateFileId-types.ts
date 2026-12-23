import type { FileId } from "#storage";

export interface FileIdMismatch {
  reason: string;
}

export interface ValidateFileIdParams {
  fileId: FileId;
}

export type ValidateFileIdResult = FileIdMismatch | null;
