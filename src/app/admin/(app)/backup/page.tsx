import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import BackupPanel from "@/components/admin/BackupPanel";
import { currentUser } from "@/lib/cms/auth";

export const dynamic = "force-dynamic";

async function deploymentPackages() {
  const dir = path.join(process.cwd(), "public", "downloads");
  try {
    const names = (await readdir(dir)).filter((name) => name.endsWith(".zip"));
    const files = await Promise.all(
      names.map(async (name) => {
        const info = await stat(path.join(dir, name));
        return { name, megabytes: info.size / (1024 * 1024), modified: info.mtimeMs };
      }),
    );
    return files.sort((a, b) => b.modified - a.modified);
  } catch {
    return [];
  }
}

export default async function AdminBackupPage() {
  const user = await currentUser();
  if (!user) return null;
  const packages = user.role === "admin" ? await deploymentPackages() : [];
  return (
    <>
      <BackupPanel canRestore={user.role === "admin"} />
      {packages.length > 0 && (
        <section className="mt-6 rounded-2xl border border-line bg-surface p-4">
          <h2 className="text-sm font-semibold text-ink">Hostinger deployment package</h2>
          <p className="mt-1 text-sm text-muted">
            Download the ZIP and upload it to Hostinger to publish the website code. Content, photos and donations live
            in the data folder and are not replaced by a deployment.
          </p>
          <ul className="mt-3 space-y-2">
            {packages.map((item) => (
              <li
                key={item.name}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line px-3 py-2"
              >
                <span className="text-sm text-ink">
                  {item.name} <span className="text-muted">· {item.megabytes.toFixed(1)} MB</span>
                </span>
                <a
                  href={`/downloads/${item.name}`}
                  download
                  className="rounded-full bg-royal px-4 py-2 text-sm font-semibold text-white hover:bg-ink"
                >
                  Download
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
