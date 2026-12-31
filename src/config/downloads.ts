// Central download configuration.
// Add a real, verified build URL here to activate the download button.
// Leave lists empty when no verified build exists: the UI shows "Пока недоступно".

export type PlatformId = 'linux' | 'windows' | 'macos';

export interface DownloadBuild {
  /** Format shown to the user, e.g. ".deb", ".AppImage", ".exe", ".dmg". */
  format: string;
  /** Verified direct download URL. Never use placeholder URLs. */
  url: string;
  /** Architecture, only when confirmed (e.g. "x86_64", "arm64"). */
  arch?: string;
  /** Version, only when known from a real release. */
  version?: string;
  /** Mark experimental builds. */
  experimental?: boolean;
}

export const downloads: Record<PlatformId, DownloadBuild[]> = {
  linux: [],
  windows: [],
  macos: [],
};

export const platformOrder: PlatformId[] = ['linux', 'windows'];
