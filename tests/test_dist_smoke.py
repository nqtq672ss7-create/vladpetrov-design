from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"


def test_required_production_files_exist() -> None:
    required = [
        DIST / "index.html",
        DIST / "CNAME",
        DIST / "robots.txt",
        DIST / "sitemap.xml",
        DIST / "llms.txt",
        DIST / "8f4a2c91e7b34d60b5c2198a3f07d14e.txt",
        DIST / "yandex_fb9d484ad3708b34.html",
        DIST / "services" / "web" / "index.html",
        DIST / "services" / "ecommerce" / "index.html",
        DIST / "services" / "wb-ozon" / "index.html",
        DIST / "services" / "logo" / "index.html",
        DIST / "case" / "focus" / "index.html",
        DIST / "case" / "duplex" / "index.html",
        DIST / "case" / "kinishop" / "index.html",
        DIST / "case" / "cocos" / "index.html",
        DIST / "portfolio" / "web" / "index.html",
        DIST / "portfolio" / "logo" / "index.html",
        DIST / "portfolio" / "info" / "index.html",
        DIST / "portfolio" / "ads" / "index.html",
        DIST / "offer" / "index.html",
        DIST / "privacy" / "index.html",
        DIST / "terms" / "index.html",
        DIST / "blog" / "index.html",
    ]
    blog_dir = ROOT / "src" / "content" / "blog"
    blog_slugs = sorted(p.stem for p in blog_dir.glob("*.md"))
    assert len(blog_slugs) >= 24, f"Expected >=24 blog posts, found {len(blog_slugs)}"
    required.extend(DIST / "blog" / slug / "index.html" for slug in blog_slugs)
    missing = [str(p.relative_to(ROOT)) for p in required if not p.is_file()]
    assert not missing, f"Missing build outputs: {missing}"
    assert not (DIST / "vlad-petrov-v5.png").exists(), (
        "Unused 3.8MB PNG should not ship to dist"
    )


def test_cname_and_canonical_domain() -> None:
    assert (DIST / "CNAME").read_text(encoding="utf-8").strip() == "bypetrov.com"
    index_html = (DIST / "index.html").read_text(encoding="utf-8")
    assert "https://bypetrov.com/" in index_html
    assert "vladpetrov-design.ru" not in index_html
    assert "vlad-petrov-v6.webp" in index_html
    assert (DIST / "vlad-petrov-v6.webp").is_file()
    assert (DIST / "vlad-petrov-v6-mob.webp").is_file()
    robots_txt = (DIST / "robots.txt").read_text(encoding="utf-8")
    assert "Host:" not in robots_txt
    offer_html = (DIST / "offer" / "index.html").read_text(encoding="utf-8")
    assert "noindex" not in offer_html
    case_html = (DIST / "case" / "focus" / "index.html").read_text(encoding="utf-8")
    assert '"@type":"CreativeWork"' in case_html
    assert '"@type":"OfferCatalog"' not in case_html
    sitemap_xml = (DIST / "sitemap.xml").read_text(encoding="utf-8")
    for loc in sitemap_xml.split("<loc>")[1:]:
        url = loc.split("</loc>", 1)[0].strip()
        assert url.endswith("/"), f"Sitemap URL missing trailing slash: {url}"
    for slug in ("web", "ecommerce", "wb-ozon", "logo"):
        assert f"https://bypetrov.com/services/{slug}/" in sitemap_xml
        svc_html = (DIST / "services" / slug / "index.html").read_text(
            encoding="utf-8"
        )
        assert '"@type":"Service"' in svc_html
        assert '"@type":"Offer"' in svc_html
        assert '"@type":"BreadcrumbList"' in svc_html
        assert 'id="lead-form"' in svc_html

    blog_html = (DIST / "blog" / "index.html").read_text(encoding="utf-8")
    assert '"@type":"Blog"' in blog_html
    assert '"@type":"BreadcrumbList"' in blog_html
    assert "https://bypetrov.com/blog/" in sitemap_xml
    blog_dir = ROOT / "src" / "content" / "blog"
    blog_slugs = sorted(p.stem for p in blog_dir.glob("*.md"))
    for post_slug in blog_slugs:
        assert f"https://bypetrov.com/blog/{post_slug}/" in sitemap_xml
        post_html = (DIST / "blog" / post_slug / "index.html").read_text(
            encoding="utf-8"
        )
        assert '"@type":"BlogPosting"' in post_html
        assert '"@type":"BreadcrumbList"' in post_html
