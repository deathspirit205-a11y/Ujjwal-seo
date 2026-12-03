"""Adds published weekly reels to the blog articles they were made from.

The social agent (ujjwal-seo-agent) writes reels/<folder>/published.json in the public
ujjwal-social-images repo once a reel is live on Instagram and Facebook. This script:
  1. finds every published.json marker (French reels only),
  2. maps its article URL (/blog/<slug>/) to src/content/blog/<slug>.md,
  3. copies the video and cover into public/videos/,
  4. adds a `video:` block to the article's frontmatter.

Articles that already have a video are left alone (one video per article), and pages that are
not in the blog collection (e.g. the Google Maps guide) are listed in the report and skipped.

Usage: python automation/social-videos/add_videos.py [--report path.md]
Prints added=<n> for GitHub Actions.
"""
import os, re, sys, json, argparse, urllib.request, urllib.error

IMAGES_REPO = os.environ.get("IMAGES_REPO", "deathspirit205-a11y/ujjwal-social-images")
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
BLOG = os.path.join(ROOT, "src", "content", "blog")
OUT = os.path.join(ROOT, "public", "videos")


def get(url, raw=False):
    req = urllib.request.Request(url, headers={"User-Agent": "ujjwal-seo-site"})
    tok = os.environ.get("GITHUB_TOKEN")
    if tok and "api.github.com" in url:
        req.add_header("Authorization", f"Bearer {tok}")
    with urllib.request.urlopen(req, timeout=120) as r:
        data = r.read()
    return data if raw else json.loads(data)


def raw_url(path):
    return f"https://raw.githubusercontent.com/{IMAGES_REPO}/HEAD/{path}"


def frontmatter_split(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None, None
    return m.group(1), text[m.end():]


def yaml_str(s):
    return json.dumps(str(s), ensure_ascii=False)   # a JSON string is a valid YAML double-quoted string


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--report", default="")
    args = ap.parse_args()

    tree = get(f"https://api.github.com/repos/{IMAGES_REPO}/git/trees/HEAD?recursive=1")
    markers = sorted(t["path"] for t in tree.get("tree", [])
                     if t["path"].startswith("reels/") and t["path"].endswith("/published.json"))
    print(f"{len(markers)} published reel(s) found")

    added, skipped = [], []
    for path in markers:
        m = json.loads(get(raw_url(path), raw=True).decode("utf-8"))
        if m.get("lang") != "fr":
            continue
        url = m.get("article", "")
        sm = re.match(r"^https://ujjwal-seo\.com/blog/([a-z0-9-]+)/?$", url)
        if not sm:
            skipped.append(f"{url}: not a blog article in the content collection, add it by hand if wanted")
            continue
        slug = sm.group(1)
        md = next((os.path.join(BLOG, slug + e) for e in (".md", ".mdx") if os.path.exists(os.path.join(BLOG, slug + e))), None)
        if not md:
            skipped.append(f"{url}: no file src/content/blog/{slug}.md")
            continue
        text = open(md, encoding="utf-8").read()
        fm, body = frontmatter_split(text)
        if fm is None:
            skipped.append(f"{url}: frontmatter not found")
            continue
        if re.search(r"^video:", fm, re.M):
            continue                                   # already has its video (one per article)

        os.makedirs(OUT, exist_ok=True)
        for src, dst in ((m["video"], f"{slug}.mp4"), (m["cover"], f"{slug}.jpg")):
            with open(os.path.join(OUT, dst), "wb") as fh:
                fh.write(get(raw_url(src), raw=True))

        lines = [
            "video:",
            f'  src: "/videos/{slug}.mp4"',
            f'  poster: "/videos/{slug}.jpg"',
            f"  duration: {float(m.get('duration') or 15):g}",
            f"  uploadDate: {m['published']}",
            "  transcript:",
        ] + [f"    - {yaml_str(t)}" for t in m.get("transcript", []) if str(t).strip()]
        if lines[-1] == "  transcript:":
            lines[-1] = "  transcript: []"
        with open(md, "w", encoding="utf-8") as fh:
            fh.write("---\n" + fm.rstrip("\n") + "\n" + "\n".join(lines) + "\n---\n" + body)
        added.append((slug, m))
        print("Added video to", slug)

    report = ["Ajoute les reels publiés à leurs articles de blog (bloc « L'essentiel en 15 secondes » "
              "+ données structurées VideoObject).", ""]
    for slug, m in added:
        report.append(f"### /blog/{slug}/")
        report.append(f"- Vidéo : `public/videos/{slug}.mp4` ({m.get('duration')} s), publiée le {m['published']}")
        report.append("- Texte affiché sous le titre :")
        report += [f"  {i}. {t}" for i, t in enumerate(m.get("transcript", []), 1)]
        report.append("")
    if skipped:
        report.append("**Non ajoutés (à voir à la main) :**")
        report += [f"- {s}" for s in skipped]
        report.append("")
    report.append("Vérifiez la vidéo et le texte sur l'aperçu Netlify avant de fusionner.")
    if args.report:
        open(args.report, "w", encoding="utf-8").write("\n".join(report) + "\n")
    for s in skipped:
        print("Skipped:", s)

    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as fh:
            fh.write(f"added={len(added)}\n")
    print(f"added={len(added)}")


if __name__ == "__main__":
    main()
