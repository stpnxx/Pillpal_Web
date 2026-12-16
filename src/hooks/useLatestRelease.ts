import { useEffect, useState } from 'react';

export const GITHUB_REPO = 'stpnxx/Pillpal_Web';
export const DEFAULT_APK_URL = `https://github.com/${GITHUB_REPO}/releases/latest/download/pillpal.apk`;
export const RELEASES_PAGE_URL = `https://github.com/${GITHUB_REPO}/releases`;

export interface ReleaseInfo {
  version: string;
  downloadUrl: string;
  publishedAt: string | null;
  assetSizeMb: string | null;
  hasLiveRelease: boolean;
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>({
    version: 'v1.0.0',
    downloadUrl: DEFAULT_APK_URL,
    publishedAt: null,
    assetSizeMb: null,
    hasLiveRelease: false,
  });

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const apkAsset = Array.isArray(data.assets)
          ? data.assets.find((a: { name?: string }) =>
              a.name?.toLowerCase().endsWith('.apk')
            )
          : null;

        setRelease({
          version: data.tag_name || 'v1.0.0',
          downloadUrl: apkAsset?.browser_download_url || DEFAULT_APK_URL,
          publishedAt: data.published_at
            ? new Date(data.published_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })
            : null,
          assetSizeMb: apkAsset?.size
            ? `${(apkAsset.size / (1024 * 1024)).toFixed(1)} MB`
            : null,
          hasLiveRelease: Boolean(apkAsset),
        });
      })
      .catch(() => {
        // Keep graceful fallback when no release is published yet or offline.
      });

    return () => {
      active = false;
    };
  }, []);

  return release;
}
